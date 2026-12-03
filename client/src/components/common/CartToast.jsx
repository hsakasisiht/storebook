import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartToast.css';

const DEFAULT_COVER =
  'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80';

export const CartToast = () => {
  const { lastAdded, clearLastAdded } = useCart();

  if (!lastAdded?.book) return null;

  const { book, quantity, timestamp } = lastAdded;

  return (
    <div
      key={timestamp}
      className="cart-toast card"
      role="status"
      aria-live="polite"
    >
      <img
        src={book.coverImage || DEFAULT_COVER}
        alt=""
        className="cart-toast-thumb"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = DEFAULT_COVER;
        }}
      />

      <div className="cart-toast-content">
        <div className="cart-toast-badge">
          <svg className="cart-toast-check" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8.5L6.5 12L13 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Added to Cart {quantity > 1 ? `(×${quantity})` : ''}
        </div>
        <div className="cart-toast-title" title={book.title}>
          {book.title}
        </div>
        <Link
          to="/cart"
          className="cart-toast-link"
          onClick={clearLastAdded}
        >
          View Cart &rarr;
        </Link>
      </div>

      <button
        type="button"
        className="cart-toast-close"
        onClick={clearLastAdded}
        aria-label="Dismiss notification"
      >
        &times;
      </button>

      <div className="cart-toast-progress" aria-hidden="true" />
    </div>
  );
};

export default CartToast;
