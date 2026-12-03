import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './BookCard.css';

export const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);
  const isOutOfStock = (book.stock ?? 0) <= 0;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCardClick = (e) => {
    if (e.target.closest('button, a')) return;
    navigate(`/books/${book._id}`);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOutOfStock) {
      addToCart(book, 1);
      setJustAdded(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setJustAdded(false), 1500);
    }
  };

  const defaultCover = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80';

  return (
    <article className="book-card card" onClick={handleCardClick}>
      <Link to={`/books/${book._id}`} className="book-card-media">
        <img
          src={book.coverImage || defaultCover}
          alt={`Cover of ${book.title}`}
          className="book-card-cover"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = defaultCover;
          }}
        />
        {book.featured && <span className="book-badge-featured">Featured</span>}
        {isOutOfStock && <span className="book-badge-out">Out of Stock</span>}
      </Link>

      <div className="book-card-body">
        {book.categoryId?.name && (
          <span className="book-category-tag">{book.categoryId.name}</span>
        )}

        <h3 className="book-card-title">
          <Link to={`/books/${book._id}`} title={book.title}>
            {book.title}
          </Link>
        </h3>

        <p className="book-card-author">by {book.author}</p>

        <div className="book-card-footer">
          <div className="book-price-block">
            <span className="book-price">₹{book.price}</span>
            <span className={`book-stock-indicator ${isOutOfStock ? 'stock-out' : 'stock-in'}`}>
              {isOutOfStock ? 'Sold Out' : (book.stock <= 3 ? `Only ${book.stock} left` : 'In Stock')}
            </span>
          </div>

          <button
            type="button"
            className={`btn btn-primary book-add-btn ${justAdded ? 'is-added' : ''}`}
            disabled={isOutOfStock}
            onClick={handleAddToCart}
            aria-label={`Add ${book.title} to cart`}
          >
            {isOutOfStock ? (
              'Sold Out'
            ) : justAdded ? (
              <span className="book-add-feedback">
                <svg className="add-check-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8.5L6.5 12L13 4.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Added
              </span>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default BookCard;
