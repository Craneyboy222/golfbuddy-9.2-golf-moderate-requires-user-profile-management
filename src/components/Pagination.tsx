import React from 'react';
import { Button } from '@material-ui/core';
import { usePagination, DOTS } from '../hooks/usePagination';

type PaginationProps = {
  totalCount: number;
  pageSize: number;
  siblingCount?: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  totalCount,
  pageSize,
  siblingCount = 1,
  currentPage,
  onPageChange
}) => {
  const paginationRange = usePagination({
    totalCount,
    pageSize,
    siblingCount,
    currentPage
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  return (
    <ul className="flex list-none">
      <li>
        <Button
          onClick={onPrevious}
          disabled={currentPage === 1}
          aria-label="Previous Page"
        >
          Previous
        </Button>
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="dots">&#8230;</li>;
        }

        return (
          <li key={index}>
            <Button
              onClick={() => onPageChange(pageNumber as number)}
              className={pageNumber === currentPage ? 'active' : ''}
              aria-label={`Page ${pageNumber}`}
            >
              {pageNumber}
            </Button>
          </li>
        );
      })}
      <li>
        <Button
          onClick={onNext}
          disabled={currentPage === paginationRange[paginationRange.length - 1]}
          aria-label="Next Page"
        >
          Next
        </Button>
      </li>
    </ul>
  );
};

export default Pagination;