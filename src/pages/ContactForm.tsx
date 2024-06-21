import React from "react";
import { useTranslation } from "react-i18next";

const ContactForm = () => {
  const { t } = useTranslation();

  return <div>{t("Contact Form")}</div>;
};

export default ContactForm;
