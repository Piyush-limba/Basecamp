import { Router } from "express";
import {changeCurrentPassword, forgetPasswordRequest, getCurrentUser, login, logoutUser, refreshAccessToken, registerUser, resendEmailVerification, resetForgotPassword, verifyEmail} from "../controllers/auth.controllers.js"
import { userRegisterValidator ,userLoginValidator, userForgotPasswordValidator, userResetForgotPasswordValidator, userChangeCurrentPasswordValidator} from "../validators/index.js";
import { validate } from "../middlewars/validator.middleware.js";
import { verifyJwt } from "../middlewars/auth.middleware.js";
const router=Router()
//unsecured route
router.route("/register").post(userRegisterValidator(),validate,registerUser)
router.route("/login").post(userLoginValidator(),validate,login)
router.route("/verify-email/:verificationToken")
.get(verifyEmail)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/forgot-password")
.post(userForgotPasswordValidator(),validate,forgetPasswordRequest)
router.route("/reset-password/:resetToken")
.post(userResetForgotPasswordValidator(),validate,resetForgotPassword) 

//secure routes
router.route("/current-user").post(verifyJwt,getCurrentUser)
router.route("/logout").post(verifyJwt,logoutUser)
router.route("/change-password").
post(verifyJwt,userChangeCurrentPasswordValidator(),validate,
changeCurrentPassword)
router.route("/resent-email-verification")
.post(verifyJwt,resendEmailVerification)

export default router;