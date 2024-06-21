import React from "react";
import { useTranslation } from "react-i18next";

const Activities = () => {
  const { t } = useTranslation();

  return <div>{t("Activities")}</div>;
};

export default Activities;
