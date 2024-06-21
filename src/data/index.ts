import { ILoginInput } from "../interfaces";

export const LOGIN_FORM: ILoginInput[] = [
  {
    lable: "Email",
    name: "email",
    placeholder: "Email address",
    type: "text",
    validation: {
      required: true,
      pattern: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
    },
  },
  {
    lable: "Password",
    name: "password",
    placeholder: "Password",
    type: "password",
    validation: {
      required: true,
      minLength: 5,
      pattern:
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    },
  },
];
