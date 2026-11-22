# TanStack Query


```
npm i @tanstack/react-query

```


## Folder Structure

- Organize server state by feature or domain rather than dumping all hooks into a single global folder

```
src/
├── lib/
│   ├── apiClient.js        # Configured Axios or Fetch wrapper with interceptors
│   └── queryClient.js      # Global QueryClient configuration & error handling
├── features/
│   └── todos/
│       ├── api/
│       │   └── todosApi.js       # Pure async HTTP functions
│       ├── hooks/
│       │   ├── todoKeys.js       # Hierarchical query key factory
│       │   └── useTodos.js       # Custom useQuery & useMutation hooks
│       └── components/
│           └── TodoList.jsx      # Clean UI component
└── main.jsx

```


## Global Client & Error Handling (queryClient.js)

Configure sensible defaults globally—such as staleTime, retry policies, and global error handlers—outside your React component tree.

```jsx

// src/lib/queryClient.js
import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      // Only show global toast notifications for background refetches that already had cached data
      if (query.state.data !== undefined) {
        console.error(`Background sync failed: ${error.message}`);
      }
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      // Global fallback error handler for mutations
      console.error(`Mutation failed: ${error.message}`);
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // Data stays fresh for 2 minutes (prevents excessive refetching)
      gcTime: 1000 * 60 * 10,   // Unused cache is garbage-collected after 10 minutes
      retry: (failureCount, error) => {
        // Do not retry on 401/403/404 client errors
        if ([401, 403, 404].includes(error?.status)) return false;
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
    },
  },
});


```

- Wrap your root application in main.jsx and include the TanStack Query Devtools (which automatically tree-shake out of production builds)

```jsx 

// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './lib/queryClient';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);


```


## Pure API Layer (todosApi.js)

Keep HTTP logic completely decoupled from React and TanStack Query. Note that if you use native fetch, you must manually throw an error on non-2xx responses so TanStack Query triggers its error state.


```jsx

// src/features/todos/api/todosApi.js
const BASE_URL = '/api/todos';

export const fetchTodos = async ({ signal, status }) => {
  const params = new URLSearchParams(status ? { status } : {});
  const res = await fetch(`${BASE_URL}?${params}`, { signal }); // Supports automatic request cancellation
  
  if (!res.ok) {
    const error = new Error('Failed to fetch todos');
    error.status = res.status;
    throw error;
  }
  return res.json();
};

export const createTodo = async (newTodo) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newTodo),
  });

  if (!res.ok) throw new Error('Failed to create todo');
  return res.json();
};


```


## Query Key Factory (todoKeys.js)

Hardcoding string arrays across components leads to cache invalidation bugs. Use a structured Query Key Factory from general to specific so you can invalidate entire feature trees or targeted items cleanly.

```jsx

// src/features/todos/hooks/todoKeys.js
export const todoKeys = {
  all: ['todos'],
  lists: () => [...todoKeys.all, 'list'],
  list: (filters) => [...todoKeys.lists(), { filters }],
  details: () => [...todoKeys.all, 'detail'],
  detail: (id) => [...todoKeys.details(), id],
};

```

## Custom Hooks & Optimistic Mutations (useTodos.js)

Encapsulate useQuery and useMutation inside custom hooks. Use queryOptions (introduced in v5) so your query configuration can be shared seamlessly with prefetching or route loaders.

```jsx
// src/features/todos/hooks/useTodos.js
import { useQuery, useMutation, useQueryClient, queryOptions } from '@tanstack/react-query';
import { fetchTodos, createTodo } from '../api/todosApi';
import { todoKeys } from './todoKeys';

// Reusable query definition (can also be passed to queryClient.prefetchQuery)
export const todosQueryOptions = (filters = {}) =>
  queryOptions({
    queryKey: todoKeys.list(filters),
    queryFn: ({ signal }) => fetchTodos({ signal, ...filters }),
  });

export function useTodos(filters) {
  return useQuery(todosQueryOptions(filters));
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    // Optimistic update pattern for instant UI feedback
    onMutate: async (newTodo) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() });
      const previousTodos = queryClient.getQueryData(todoKeys.list({}));

      queryClient.setQueryData(todoKeys.list({}), (old = []) => [
        ...old,
        { id: `temp-${Date.now()}`, ...newTodo, optimistic: true },
      ]);

      return { previousTodos };
    },
    onError: (err, newTodo, context) => {
      // Roll back to snapshot if the server request fails
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.list({}), context.previousTodos);
      }
    },
    onSettled: () => {
      // Always refetch after error or success to ensure server sync
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
    },
  });
}

```

## Clean UI Component (TodoList.jsx)

Your component stays focused purely on rendering states (isPending, isError, data) without useEffect or manual loading flags.

```jsx

// src/features/todos/components/TodoList.jsx
import { useState } from 'react';
import { useTodos, useCreateTodo } from '../hooks/useTodos';

export function TodoList() {
  const [title, setTitle] = useState('');
  const { data: todos, isPending, isError, error } = useTodos({});
  const { mutate: addTodo, isPending: isAdding } = useCreateTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo({ title }, { onSuccess: () => setTitle('') });
  };

  if (isPending) return <p>Loading tasks...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task..."
          disabled={isAdding}
        />
        <button type="submit" disabled={isAdding}>Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ opacity: todo.optimistic ? 0.6 : 1 }}>
            {todo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}


```


Key Production Rules to Follow

- Server state vs. client state. Never copy useQuery data into Redux, Zustand, or useState; treat TanStack Query as your single source of truth for remote data.

- Use select for data transformations. If a component only needs a filtered list or derived count, pass a select option to useQuery so components only re-render when the derived slice changes.

- Gate dependent queries with enabled. Pass enabled: Boolean(userId) when a query relies on an ID from a previous call or URL parameter to prevent firing invalid requests.

- Leverage signal for cancellation. Passing the signal provided inside queryFn to fetch or Axios automatically aborts stale in-flight requests when search inputs or filters change rapidly






