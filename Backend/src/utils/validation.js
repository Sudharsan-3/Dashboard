export const validation = {
    ensureUserUnique :(user)=>{
        if(user){
            const error = new Error("User already exist");
            error.statusCode = 409;
            throw error
        }
    },
    ensureUserExists : (user) =>{
        if(!user){
            console.log(user)
            const error = new Error("User not founded");
            error.statusCode = 204;
            throw error
        }
    },  
    ensureDataExsists : (data,message = "No data founded")=>{
        if(!data){
            const error = new Error(message);
            error.statusCode=201;
            throw error
        }
    },
    ensureUserIdProvided : (id,message="Please provide id")=>{
        if(!id){
            const error = new Error(message);
            error.statusCode=400
            throw error
        }

    },
    ensureAnyOneFieldIsProvided: (title, body, message = "Please provide at least one field (title or body) to proceed") => {
        // If BOTH title and body are missing
        if (!title && !body) {
          const error = new Error(message);
          error.statusCode = 400;
          throw error;
        }
      },
      
    ensureAllFieldPorivided :(title,body,message="Please provide title and body to proceed")=>{
        if(!title || !body){
            const error = new Error(message);
            error.statusCode = 400
            throw error
        }
    }
    
}