// Middleware to handle requests to non-existing routes
const notFound = (req, res, next) => {
  res.status(404).json({
    status: 'error',
    message: `Route not found: ${req.originalUrl}`,
  });
};

// Export the not-found middleware
export default notFound;