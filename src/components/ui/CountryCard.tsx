import React from "react";
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";
interface CountryData {
  _id: number;
  name: string;
  currency: string;
  location: {
    lng: number;
    lat: number;
  };
}

const CountryCard = ({ country }: { country: CountryData }) => {
  const { t } = useTranslation();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className="flex items-center mb-4 p-4 border border-gray-300 rounded-lg"
      data-aos="fade-up"
    >
      {inView && (
        <>
          <div className="flex flex-col justify-between w-full">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold">
                  {t("Name")}: {country.name}
                </span>
                <span className="text-sm text-gray-600 block">
                  {t("Currency")}: {country.currency}
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
export default CountryCard;
