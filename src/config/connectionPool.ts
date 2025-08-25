/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections in the pool
  min: 5, // Minimum number of connections in the pool
  idleTimeoutMillis: 30000, // How long a client is allowed to remain idle before being closed
  connectionTimeoutMillis: 2000, // Maximum time to wait for a new connection
  errorThreshold: 5, // Number of errors before notification
  monitorInterval: 60000 // Interval to monitor connection pool status
};