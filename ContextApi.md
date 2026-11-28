# Context Api




1. Production Folder Structure (JSX)

Organize contexts inside their respective feature folders rather than dumping everything into one global directory:
text

```
src/
│
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   ├── ThemeContext.jsx
│   └── index.js
│
├── hooks/
│   ├── useAuth.js
│   ├── useCart.js
│   └── useTheme.js
│
├── services/
│   ├── auth.service.js
│   └── cart.service.js
│
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
│
├── pages/
│   ├── Login.jsx
│   └── Products.jsx
│
└── App.jsx

```


2. Create Context

AuthContext.jsx


```jsx

import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        logout,
        isAuthenticated: Boolean(user),
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

```
3. Create a custom hook

useAuth.js

```jsx

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
};


```

### Why use a custom hook?

Instead of writing:

```js
const { user, login, logout } = useContext(AuthContext);
```


You write:

```js 

const { user, login, logout } = useAuth();

```

It also protects developers from accidentally using the context outside its provider.

5. Provide Context globally

App.jsx

```jsx

import { AuthProvider } from "./context/AuthContext";

function App() {
    return (
        <AuthProvider>
            <MainApp />
        </AuthProvider>
    );
}

export default App;

```

6. Consume Context anywhere
For example, your Navbar:

```jsx

import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav>
            {user ? (
                <>
                    <span>{user.firstName}</span>
                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            ) : (
                <span>Login</span>
            )}
        </nav>
    );
};

export default Navbar;

```

