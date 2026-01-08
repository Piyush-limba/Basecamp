import {ApiError} from "../utiles/api-error.js"
import {User} from "../models/user.model.js"
import {asyncHandler} from "../utiles/async-handler.js"
import jwt from "jsonwebtoken"

export const verifyJwt=asyncHandler(async(req,res,next)=>{
const Token=req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","")

if(!Token){
    throw new ApiError(401,"Unauthorized request")
}

try {
    const decoded=jwt.verify(Token,process.env.ACCESS_TOKEN_SECRET)

    const user=await User.findById(decoded._id).select( "-password -refreshToken -emailVerificationToken -emailVerificationExpiry",)
    
    if(!user){
        throw new ApiError(401,"Invalid user")
    }

    req.user=user
    next()
} catch (error) {
    throw new ApiError(401,"Invalid access token")
}
})