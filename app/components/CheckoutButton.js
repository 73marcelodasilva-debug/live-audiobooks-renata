'use client';

import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function CheckoutButton({ planId, children }) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ planId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Não foi possível iniciar o checkout.');
      }

      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error('Stripe não pôde ser carregado.');
      }

      const result = await stripe.redirectToCheckout({ sessionId: data.sessionId });
      if (result.error) {
        throw new Error(result.error.message);
      }
    } catch (error) {
      console.error(error);
      alert(error.message || 'Erro ao criar o checkout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button className="btn btn-primary" onClick={handleCheckout} disabled={loading}>
      {loading ? 'Abrindo checkout...' : children}
    </button>
  );
}
