import * as yup from "yup";

export const LOGIN_SCHEMA = yup
  .object({
    email: yup
      .string()
      .required("Email is required")
      .matches(
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
        "Not valid email!"
      ),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password should be at-least 8 characters")
      .matches(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must include uppercase, lowercase, digits, and special characters!"
      ),
  })
  .required();
