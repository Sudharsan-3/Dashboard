export const validation = {
    ensureDataExsists: (data, message = "No data found") => {
        if (data === null || data === undefined) {
            const error = new Error(message);
            error.statusCode = 404;
            throw error;
        }
    },    
  
    ensureUserExists: (user) => {
      if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
      }
    },
  
    ensureUserIdProvided: (id, message = "Please provide id") => {
      if (!id) {
        const error = new Error(message);
        error.statusCode = 400; // Bad Request
        throw error;
      }
    },
  
    ensureAnyOneFieldIsProvided: (title, body, message = "Please provide at least one field") => {
      if (!title && !body) {
        const error = new Error(message);
        error.statusCode = 400; // Bad Request
        throw error;
      }
    },
  
    ensureAllFieldPorivided: (title, body, message = "Please provide title and body") => {
      if (!title || !body) {
        const error = new Error(message);
        error.statusCode = 400; // Bad Request
        throw error;
      }
    },
  
    ensureUserUnique: (user) => {
      if (user) {
        const error = new Error("User already exists");
        error.statusCode = 409; // Conflict
        throw error;
      }
    },
  };
  