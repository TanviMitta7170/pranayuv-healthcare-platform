import React from 'react';
import { Product } from '../types';
import styles from './ProductDetailModal.module.css';

interface Props {
  product: Product | null;
  onClose: () => void;
}

const fallbackSvg = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="100%" height="100%" fill="%23eef6fb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="36" fill="%230b3b5a">Image not available</text></svg>';

const ProductDetailModal: React.FC<Props> = ({ product, onClose }) => {
  if (!product) return null;

  const price = product.price
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(product.price)
    : '';

  const onImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    if (img.src !== fallbackSvg) {
      img.src = fallbackSvg;
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div>
          <img className="modal-image" src={product.imageUrl || fallbackSvg} alt={product.name} onError={onImgError} />
        </div>
        <div className="modal-content">
          <div className={styles.header}>
            <div>
              <div className="kicker">{product.category}</div>
              <h2 className={styles.title}>{product.name}</h2>
              <div className="kicker" style={{ marginTop: 6 }}>SKU: {product.id}</div>
            </div>
            <div className={styles.price}>
              <div className="price">{price}</div>
              <div className={`badge ${product.inStock ? 'badge-stock-in' : 'badge-stock-out'}`} style={{ marginTop: 8 }}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </div>
            </div>
          </div>

          <p className={styles.description}>{product.description}</p>

          {product.specifications && (
            <div>
              <div className="kicker">Specifications</div>
              <div className="spec-badges" style={{ marginTop: 8 }}>
                {product.specifications.split(';').map((s, i) => (
                  <div key={i} className="spec-badge">
                    {s.trim()}
                  </div>
                ))}
              </div>
            </div>
          )}

          {product.features && product.features.length > 0 && (
            <div>
              <div className="kicker">Features</div>
              <ul style={{ marginTop: 8 }}>
                {product.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.actions}>
            <button className="btn btn-primary" onClick={onClose}>Close</button>
            <div className={styles.cta}>
              <button className="btn btn-primary">Request Quote</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
