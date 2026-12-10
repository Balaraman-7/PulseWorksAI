import jwt from "jsonwebtoken"

const socketAuth= (socket,next)=>{
    const token = socket.handshake.auth.token;
    if(!token){
        return next(new Error("Not authenticated"));
    }
    try {
        socket.user = jwt.verify(token,'some-random-long-string');
        return next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return next(new Error("Token expired. Please log in again."));
        }
        if (error instanceof jwt.JsonWebTokenError) {
            return next(new Error("Invalid authentication token."));
        }
        return next(error);
    }
}

export default socketAuth;