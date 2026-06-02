import React from 'react';
import { Product } from '../types';
import styles from './ProductCard.module.css';

interface Props { product: Product; onView: (p: Product) => void }

const fallbackSvg = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="%23eef6fb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="%230b3b5a">Image not available</text></svg>';

const ProductCard: React.FC<Props> = ({ product, onView }) => {
  const price = product.price ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(product.price) : '';

  const onImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    if (img.src !== fallbackSvg) img.src = fallbackSvg;
  };

  return (
    <article className={styles.card} aria-labelledby={`p-${product.id}`}>
      <img className={styles.image} src={product.imageUrl || fallbackSvg} alt={product.name} onError={onImgError} />
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.tag}>{product.category}</span>
          <div className={styles.price}>{price}</div>
        </div>
        <h3 className={styles.name} id={`p-${product.id}`}>{product.name}</h3>
        <p className={styles.desc}>{product.description}</p>
        <div className={styles.spacer} />
        <div className={styles.actions}>
          <div className={`${styles.stock} ${product.inStock ? styles.in : styles.out}`}>{product.inStock ? 'In Stock' : 'Out of Stock'}</div>
          <button className="btn btn-primary" onClick={() => onView(product)}>View Details</button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
