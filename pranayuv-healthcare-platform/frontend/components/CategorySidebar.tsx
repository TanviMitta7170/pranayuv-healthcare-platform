import React from 'react';
import styles from './CategorySidebar.module.css';

interface Props {
  categories: { name: string; count: number }[];
  active?: string | null;
  onSelect: (name: string | null) => void;
}

const CategorySidebar: React.FC<Props> = ({ categories, active, onSelect }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.box}>
        <div className="kicker">Categories</div>
        <ul className={styles.list} role="list">
          <li className={`${styles.item} ${active === null ? styles.active : ''}`} onClick={() => onSelect(null)}>
            <span>All</span>
            <span>{categories.reduce((s, c) => s + c.count, 0)}</span>
          </li>
          {categories.map(c => (
            <li key={c.name} className={`${styles.item} ${active === c.name ? styles.active : ''}`} onClick={() => onSelect(c.name)}>
              <span>{c.name}</span>
              <span>{c.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default CategorySidebar;
