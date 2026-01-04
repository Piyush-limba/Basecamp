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

export{userRegisterValidator,userLoginValidator}