/* Common types */

/**
 * Represents a paginated list of items.
 */
export interface PaginatedList<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Represents a geographic location.
 */
export interface Location {
  latitude: number;
  longitude: number;
}
