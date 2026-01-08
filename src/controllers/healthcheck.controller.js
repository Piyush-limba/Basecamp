import { ApiResponse } from "../utiles/api-response.js";
import { asyncHandler } from "../utiles/async-handler.js";
// try {
//     res.status(200).json(
//         new ApiResponse(200,{message:"server is running"})
//     )
// } catch (error) {   
// }
const healthCheck=asyncHandler((req,res)=>{
    res.status(200).json( 
        new ApiResponse(200,{message:"server is running"})
    )
})

export {healthCheck}