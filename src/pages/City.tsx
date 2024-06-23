import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { API, MAPAPI } from "../endpoints/EndPoints";
import { getCookie } from "../hooks/useGetCookie";
import axiosInstance from "../config/axios.config";
import {
  Skeleton,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import Modal from "../components/ui/Modal"; // Assuming you have a Modal component
import Button from "../components/ui/Button"; // Assuming you have a Button component
import CityCard from "../components/ui/CityCard"; // Assuming you have a CityCard component
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

interface CityData {
  _id: number;
  name: string;
  location: {
    lng: number;
    lat: number;
  };
}

interface CountryData {
  _id: number;
  name: string;
}

const City = () => {
  const { t } = useTranslation();
  const [cityData, setCityData] = useState<CityData[]>([]);
  const [countryData, setCountryData] = useState<CountryData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCity, setNewCity] = useState({
    name: "",
    country: "",
    location: { lng: 0, lat: 0 },
  });

  const skeletonCount = 5;

  useEffect(() => {
    const accessToken = getCookie("accessToken");
    const fetchCityData = async () => {
      try {
        const { status, data } = await axiosInstance.get(API.CITIES, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (status === 200) {
          setCityData(data.data);
        } else {
          toast.error("Unexpected error !");
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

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
      }
    };

    fetchCityData();
    fetchCountryData();
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const handleAddCity = async () => {
    const cityExists = cityData.some(
      (city) => city.name.toLowerCase() === newCity.name.toLowerCase()
    );

    if (cityExists) {
      toast.error("City already exists!");
      return;
    }

    try {
      const res = await axiosInstance.post(API.NEW_CITIES, newCity);
      if (res.status === 201) {
        setCityData([...cityData, res.data.data]); // Ensure you're accessing the correct data structure
        toast.success("City added successfully!");
        setIsAddModalOpen(false);
      } else {
        toast.error("Failed to add city!");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred!");
    }
  };

  const handleMapClick = (event) => {
    setNewCity({
      ...newCity,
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
          {t("City")}
        </h2>
        <Button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          data-aos="fade-left"
          onClick={() => setIsAddModalOpen(true)}
        >
          + {t("Add new City")}
        </Button>
      </div>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold mb-4">{t("List of Cities")}</h1>
        <h1 className="text-2xl font-bold mb-4">
          {t("Total")}:{" "}
          <span className="text-[#f2751a]">{cityData.length}</span>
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
          : cityData.map((city) => <CityCard key={city._id} city={city} />)}
      </div>

      {/* Add City Modal */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          closeModal={() => setIsAddModalOpen(false)}
          title={t("Add new City") ?? ""}
          description={t("Fill in the details to add a new city") ?? ""}
        >
          <div className="space-y-4">
            <LoadScript googleMapsApiKey={MAPAPI}>
              <GoogleMap
                mapContainerStyle={{ height: "400px", width: "100%" }}
                center={{
                  lat: newCity.location.lat,
                  lng: newCity.location.lng,
                }}
                zoom={8}
                onClick={handleMapClick}
              >
                <Marker
                  position={{
                    lat: newCity.location.lat,
                    lng: newCity.location.lng,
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
              value={newCity.name}
              onChange={(e) => setNewCity({ ...newCity, name: e.target.value })}
              fullWidth
              className="mb-4"
            />
            <FormControl fullWidth className="mb-4">
              <InputLabel>{t("Select Country")}</InputLabel>
              <Select
                value={newCity.country}
                onChange={(e) =>
                  setNewCity({ ...newCity, country: e.target.value })
                }
              >
                {countryData.map((country) => (
                  <MenuItem key={country._id} value={country.name}>
                    {country.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddCity();
            }}
          >
            <div>
              <Button type="submit" fullWidth className="mt-4">
                {t("Submit")}
              </Button>
              <Button variant={"cancel"} fullWidth className="mt-4">
                {t("Cancel")}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default City;
