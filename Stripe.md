# Stripe 

## What is stripe ? and how to define in short ?

Short definition:

Stripe is an online payment processing platform that allows businesses to accept, process, and manage payments through websites and mobile applications.

In simple words:

Suppose a customer purchases a product from your marketplace:
1. Customer clicks Pay Now.
2. Stripe securely processes the payment.
3. Stripe communicates the payment result to your backend.
4. Your backend verifies the payment.
5. Your system updates the order status.

## How to use in react in front-end ?

Install React libraries

```
npm install @stripe/stripe-js @stripe/react-stripe-js

```

### Production frontend folder structure

```
src/
├── features/
│   └── payment/
│       ├── components/
│       │   ├── CheckoutButton.jsx
│       │   ├── PaymentForm.jsx
│       │   └── PaymentStatus.jsx
│       │
│       ├── pages/
│       │   ├── CheckoutPage.jsx
│       │   ├── PaymentSuccess.jsx
│       │   └── PaymentCancel.jsx
│       │
│       ├── services/
│       │   └── payment.service.js
│       │
│       ├── hooks/
│       │   └── usePayment.js
│       │
│       └── utils/
│           └── stripe.js
│
└── .env

```

Remember:
- pk_test_ is a public key.
- sk_test_ is a secret key and belongs only in your backend.
- Never put the secret key in a VITE_ variable.

### Step 2: Create a payment service
```
services/payment.service.js
```
```js
const API_URL = import.meta.env.VITE_API_URL;

export const createCheckoutSession = async (orderId) => {
  const response = await fetch(
    `${API_URL}/payments/create-checkout-session`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ orderId }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to start checkout");
  }

  return data;
};
```

#### Production frontend implementation — Stripe Checkout

Let's implement the hosted Checkout approach properly.

Step 1: Configure Stripe

```
.env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
VITE_API_URL=http://localhost:5000/api

```
### Create a payment service

``` services/payment.service.js ```

```js

const API_URL = import.meta.env.VITE_API_URL;

export const createCheckoutSession = async (orderId) => {
  const response = await fetch(
    `${API_URL}/payments/create-checkout-session`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ orderId }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to start checkout");
  }

  return data;
};

```
Why create a separate service?

Your React components should not contain all API communication logic.

For example, later you can add:
- createCheckoutSession()
- getPaymentStatus()
- requestRefund()
- getTransactionHistory()

#### Step 2: Create a reusable CheckoutButton

``` components/CheckoutButton.jsx ```

```js
import { useState } from "react";
import { createCheckoutSession } from "../services/payment.service";

function CheckoutButton({ orderId }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError("");

      const data = await createCheckoutSession(orderId);

      if (!data.url) {
        throw new Error("Checkout URL not received");
      }

      window.location.assign(data.url);

    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
      >
        {loading ? "Redirecting..." : "Pay Now"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export default CheckoutButton;

```

Now use it in your checkout page:

```js

<CheckoutButton orderId={order._id} />

```


The backend must authenticate the customer, verify order ownership, calculate the amount from trusted database records and create the Stripe session. The frontend sends only the order ID.


#### Payment success and cancel pages

Create two React routes:

```jsx

<Route
  path="/payment/success"
  element={<PaymentSuccess />}
/>

<Route
  path="/payment/cancel"
  element={<PaymentCancel />}
/>

```
``` PaymentSuccess.jsx ```

Don't immediately show "Payment Successful" just because the customer reached this page.

Instead:
1. Read the Checkout Session ID from the URL.
2. Send it to your backend.
3. Backend retrieves the session from Stripe and verifies it.
4. Display the verified payment status.
Example frontend:

```js
import { useEffect, useState } from "react";

function PaymentSuccess() {
  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const sessionId = new URLSearchParams(
          window.location.search
        ).get("session_id");

        if (!sessionId) {
          setStatus("invalid");
          return;
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/payments/status?session_id=${encodeURIComponent(sessionId)}`,
          { credentials: "include" }
        );

        const data = await response.json();

        setStatus(
          response.ok && data.paymentStatus === "paid"
            ? "paid"
            : "pending"
        );
      } catch {
        setStatus("pending");
      }
    };

    verifyPayment();
  }, []);

  if (status === "verifying") return <p>Verifying payment...</p>;
  if (status === "paid") return <h2>Payment successful!</h2>;
  if (status === "pending") return <h2>Payment processing...</h2>;

  return <h2>Unable to verify payment.</h2>;
}

export default PaymentSuccess;

```

The backend should independently verify the session belongs to the authenticated customer and the correct order. The webhook remains responsible for reliably updating the order, even if this page is never opened.

[Stripe Doc Url ](https://docs.stripe.com/sdks/stripejs-react?utm_source=chatgpt.com)


1$ = 100cent

