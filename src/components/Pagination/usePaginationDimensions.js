import { useEffect, useRef, useState } from 'react';

const usePaginationDimensions = (totalPages) => {
  const paginationRef = useRef(null);
  const [maxPages, setMaxPages] = useState(totalPages);

  useEffect(() => {
    const element = paginationRef.current;
    if (!element) return undefined;

    const updatePageLimit = () => {
      const availableWidth = element.clientWidth;
      const arrowSpace = 88;
      const pageWidth = 44;
      const pages = Math.max(5, Math.floor((availableWidth - arrowSpace) / pageWidth));

      setMaxPages(pages);
    };

    updatePageLimit();
    const observer = new ResizeObserver(updatePageLimit);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { paginationRef, maxPages };
};

export default usePaginationDimensions;
