import { ReactNode } from "react";

export interface IRouteProps {
  isAllowed: boolean;
  redirectPath: string;
  children: ReactNode;
  data?: unknown;
}

export interface IFormInput {
  email: string;
  password: string;
}

export interface ILoginInput {
  lable: "Email" | "Password";
  name: "email" | "password";
  placeholder: string;
  type: string;
  validation: {
    required: boolean;
    minLength?: number;
    pattern?: RegExp;
  };
}
