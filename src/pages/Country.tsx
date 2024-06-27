import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { API, MAPAPI } from "../endpoints/EndPoints";
import { getCookie } from "../hooks/useGetCookie";
import axiosInstance from "../config/axios.config";
import { Skeleton, TextField } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import CountryCard from "../components/ui/CountryCard";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

interface CountryData {
  _id: number;
  name: string;
  currency: string;
  location: {
    lng: number;
    lat: number;
  };
}
const Country = () => {
  const { t } = useTranslation();
  const [countryData, setCountryData] = useState<CountryData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCountry, setNewCountry] = useState({
    name: "",
    currency: "",
    location: { lng: 0, lat: 0 },
  });

  const skeletonCount = 5;

  useEffect(() => {
    const accessToken = getCookie("accessToken");
    const fetchCountryData = async () => {
      try {
        const { status, data } = await axiosInstance.get(API.COUNTRIES, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (status === 200) {
          setCountryData(data.data);
        } else {
          toast.error("Unexpected error !");
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCountryData();
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const handleAddCountry = async () => {
    const countryExists = countryData.some(
      (country) => country.name.toLowerCase() === newCountry.name.toLowerCase()
    );

    if (countryExists) {
      toast.error("Country already exists!");
      return;
    }

    try {
      const res = await axiosInstance.post(API.NEW_COUNTRIES, newCountry);
      if (res.status === 201) {
        setCountryData([...countryData, res.data.data]); // Ensure you're accessing the correct data structure
        toast.success("Country added successfully!");
        setIsAddModalOpen(false);
      } else {
        toast.error("Failed to add country!");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred!");
    }
  };

  const handleMapClick = (event) => {
    setNewCountry({
      ...newCountry,
      location: {
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      },
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold" data-aos="fade-up">
          {t("Country")}
        </h2>
        <Button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          data-aos="fade-left"
          onClick={() => setIsAddModalOpen(true)}
        >
          + {t("Add new Country")}
        </Button>
      </div>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold mb-4">{t("List of Country")}</h1>
        <h1 className="text-2xl font-bold mb-4">
          {t("Razem")}:{" "}
          <span className="text-[#f2751a]">{countryData.length}</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {isLoading
          ? [...Array(skeletonCount)].map((_, index) => (
              <div
                key={index}
                className="flex items-center mb-4 p-4 border border-gray-300 rounded-lg"
              >
                <Skeleton variant="circular" width={40} height={40} />
                <div className="flex flex-col justify-between w-full ml-4">
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="text" width="60%" />
                </div>
              </div>
            ))
          : countryData.map((country) => (
              <CountryCard key={country._id} country={country} />
            ))}
      </div>

      {/* Add Country Modal */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          closeModal={() => setIsAddModalOpen(false)}
          title={t("Add new Country") ?? ""}
          description={t("Fill in the details to add a new country") ?? ""}
        >
          <div className="space-y-4">
            <LoadScript googleMapsApiKey={MAPAPI}>
              <GoogleMap
                mapContainerStyle={{ height: "400px", width: "100%" }}
                center={{
                  lat: newCountry.location.lat,
                  lng: newCountry.location.lng,
                }}
                zoom={8}
                onClick={handleMapClick}
              >
                <Marker
                  position={{
                    lat: newCountry.location.lat,
                    lng: newCountry.location.lng,
                  }}
                />
              </GoogleMap>
            </LoadScript>
            <TextField
              label={t("Search for a location")}
              fullWidth
              className="mb-4"
            />
            <TextField
              label={t("Name")}
              value={newCountry.name}
              onChange={(e) =>
                setNewCountry({ ...newCountry, name: e.target.value })
              }
              fullWidth
              className="mb-4"
            />
            <TextField
              label={t("Currency")}
              value={newCountry.currency}
              onChange={(e) =>
                setNewCountry({ ...newCountry, currency: e.target.value })
              }
              fullWidth
              className="mb-4"
            />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddCountry();
            }}
          >
            <div>
              <Button type="submit" fullWidth className="mt-4">
                {t("Submit")}
              </Button>
              <Button
                onClick={() => {
                  setIsAddModalOpen(false);
                }}
                variant={"cancel"}
                fullWidth
                className="mt-4"
              >
                {t("Cancel")}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default Country;
