export const getVisiblePages = (page, totalPages, maxPages) => {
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
