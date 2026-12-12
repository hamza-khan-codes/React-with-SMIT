# Supabase 

## What is Supabase?

An open-source Backend-as-a-Service (BaaS) platform.
Official website supabase.com

Think of Supabase as a ready-made backend for your application.

```
npm install @supabase/supabase-js

```

 Get API credentials
Open your Supabase project and find the Project URL and Publishable Key in the Connect panel.

Create this file:

/.env.local
```js
VITE_SUPABASE_URL=your_project_url

VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

## Create Supabase client

Create this file:

src/lib/supabaseClient.js

```js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

```

Create your first database table
Open:

Supabase Dashboard → SQL Editor → New Query

Execute:
```js
CREATE TABLE products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```


This creates a products table.

Add some sample data:

```js
INSERT INTO products (name, price)
VALUES
('Laptop', 150000),
('Keyboard', 5000),
('Mouse', 2500);

```