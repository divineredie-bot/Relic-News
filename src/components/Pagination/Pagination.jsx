import styles from './styles.module.css';
import { useEffect, useRef, useState } from 'react';

const getVisiblePages = (page, totalPages, maxPages) => {
  if (totalPages <= maxPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (page <= 3) {
    return [1, 2, 3, 4, 'end', totalPages];
  }

  if (page >= totalPages - 2) {
    return [1, 'start', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, 'start', page - 1, page, page + 1, 'end', totalPages];
};

const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;

  const paginationRef = useRef(null);
  const [maxPages, setMaxPages] = useState(totalPages);

  useEffect(() => {
    const element = paginationRef.current;
    if (!element) return undefined;

    const updatePageLimit = () => {
      const availableWidth = element.clientWidth;
      const arrowSpace = 88;
      const pageWidth = 44;
      setMaxPages(Math.max(5, Math.floor((availableWidth - arrowSpace) / pageWidth)));
    };

    updatePageLimit();
    const observer = new ResizeObserver(updatePageLimit);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const visiblePages = getVisiblePages(page, totalPages, maxPages);

  return (
    <nav ref={paginationRef} className={styles.pagination} aria-label="Пагинация новостей">
      <button
        className={styles.arrow}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label="Предыдущая страница"
      >
        {'<'}
      </button>

      {visiblePages.map((p, index) => p === 'start' || p === 'end'
        ? <span className={styles.ellipsis} key={`${p}-${index}`}>…</span>
        : (
          <button
            className={`${styles.page} ${p === page ? styles.active : ''}`}
            key={p}
            disabled={p === page}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        ))}

      <button
        className={styles.arrow}
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Следующая страница"
      >
        {'>'}
      </button>
    </nav>
  );
};

export default Pagination;
