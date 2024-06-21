import React from "react";
import { useTranslation } from "react-i18next";

const Country = () => {
  const { t } = useTranslation();

  return <div>{t("Country")}</div>;
};

export default Country;
