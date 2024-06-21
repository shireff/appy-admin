import React from "react";
import { useTranslation } from "react-i18next";

const City = () => {
  const { t } = useTranslation();

  return <div>{t("City")}</div>;
};

export default City;
