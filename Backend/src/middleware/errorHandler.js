export const errorHandler = (err, req, res, next) => {
    const status = err.statusCode || 500;
  
    const message =
      status === 500
        ? "Something went wrong, please try again later."
        : err.message;
  
    const response = { success: false, message };
  
    // Include stack only in development
    if (process.env.NODE_ENV === "development") {
      response.stack = err.stack;
    }
  
    res.status(status).json(response);
  };
  