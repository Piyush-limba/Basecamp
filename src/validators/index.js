import { body } from "express-validator";

const userRegisterValidator=()=>{
    return [

        body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email is invalidate"),
        body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .isLength({min:3})
        .withMessage("username should be atleast 3 character")
        .isLowercase()
        .withMessage("username should be in lowercase"),
        body("password")
        .notEmpty()
        .withMessage("password is required"),
        body("fullName").optional().trim()
    ]
}

const userLoginValidator=()=>{
    return [
        body("email")
        .notEmpty()
        .withMessage("email is required")
        .isEmail().withMessage("email is invalid"),
        body("password").notEmpty().withMessage("password is required")
    ]
}

const userChangeCurrentPasswordValidator=()=>{
    return [
        body("oldPassword").notEmpty()
        .withMessage("Old password is required"),
        body("newPassword").notEmpty()
        .withMessage("New password is required")
    ]
}

const userForgotPasswordValidator=()=>{
    return [
        body("email").notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email is invaild")
    ]
}

const userResetForgotPasswordValidator=()=>{
    return[
        body("newPassword").notEmpty()
        .withMessage("Password is required")
    ]
}
export{userResetForgotPasswordValidator,userForgotPasswordValidator ,userChangeCurrentPasswordValidator,userRegisterValidator,userLoginValidator}