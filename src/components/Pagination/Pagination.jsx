import styles from './styles.module.css';
import { getVisiblePages } from './paginationUtils.js';
import usePaginationDimensions from './usePaginationDimensions.js';

const Pagination = ({ page, totalPages, onChange }) => {
  const { paginationRef, maxPages } = usePaginationDimensions(totalPages);

  if (totalPages <= 1) return null;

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
