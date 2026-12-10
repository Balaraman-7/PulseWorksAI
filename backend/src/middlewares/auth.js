import jwt from "jsonwebtoken"
const requireAuth = (req,res,next)=>{
    const header = req.headers.authorization;
    console.log(header)
    const [scheme, token] = (header ?? "").split(" ");
    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ message: "Login required" });
    }
    try{
        req.user = jwt.verify(token,'some-random-long-string');
        next();
    }
    catch(err){
        if (err instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ message: "Session expired. Please log in again.", code: "TOKEN_EXPIRED" });
        }
        if (err instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: "Invalid authentication token.", code: "INVALID_TOKEN" });
        }
        return next(err);
    }
}

export default requireAuth;


