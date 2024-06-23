import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axiosInstance from "../config/axios.config";
import { API } from "../endpoints/EndPoints";
import { getCookie } from "../hooks/useGetCookie";
import toast from "react-hot-toast";
import { Skeleton } from "@mui/material";
import { useInView } from "react-intersection-observer";
import AOS from "aos";
import "aos/dist/aos.css";
import { IContactFormData } from "../interfaces";

const ContactForm = () => {
  const { t } = useTranslation();
  const [contactFormData, setContactFormData] = useState<IContactFormData[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const skeletonCount = 5;

  useEffect(() => {
    const accessToken = getCookie("accessToken");
    const fetchContactFormData = async () => {
      try {
        const { status, data } = await axiosInstance.get(API.CONTACT_FORM, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (status === 200) {
          setContactFormData(data.data);
        } else {
          toast.error("Unexpected error !");
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchContactFormData();
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4" data-aos="fade-up">
        {t("Contact Form")}
      </h2>
      <div className="flex justify-between">
        <h2 className="text-xl font-bold mb-4" data-aos="fade-up">
          {t("List of Contact Form")}
        </h2>
        <h2 className="text-xl font-bold mb-4" data-aos="fade-up">
          Razem:{" "}
          <span className="text-[#f2751a]">{contactFormData.length}</span>
        </h2>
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
                  <Skeleton variant="text" width="60%" />
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="text" width="40%" />
                </div>
              </div>
            ))
          : contactFormData.map((contact) => (
              <ContactCard key={contact._id} contact={contact} />
            ))}
      </div>
    </div>
  );
};

const ContactCard = ({ contact }: { contact: IContactFormData }) => {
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
          <div className="w-[50px] h-[45px] rounded-full bg-gray-300 flex items-center justify-center mb-[55px] mr-4 overflow-hidden">
            <span className="text-white">{contact.name.charAt(0)}</span>
          </div>
          <div className="flex flex-col justify-between w-full">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold">{contact.name}</span>
                <span className="text-sm text-gray-600 block">
                  {contact.email}
                </span>
                <span className="text-sm text-gray-600 block">
                  {contact.subject}
                </span>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-sm text-gray-600">{contact.message}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ContactForm;
