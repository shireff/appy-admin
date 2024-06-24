// import React from "react";
// import Modal from "./Modal"; // Adjust the import based on your file structure
// import Button from "./Button"; // Adjust the import based on your file structure

// interface ModalsProps {
//   isUsersModalOpen: boolean;
//   setIsUsersModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   isBusinessesModalOpen: boolean;
//   setIsBusinessesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   isActivitiesModalOpen: boolean;
//   setIsActivitiesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   isContactFormsModalOpen: boolean;
//   setIsContactFormsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   isCountriesModalOpen: boolean;
//   setIsCountriesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   isCitiesModalOpen: boolean;
//   setIsCitiesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   isBookingModalOpen: boolean;
//   setIsBookingModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   data: {
//     users: number;
//     businesses: number;
//     activities: number;
//     contactForms: number;
//     countries: number;
//     cities: number;
//     booking: {
//       accepted: number;
//       declined: number;
//       totalProfit: string;
//     };
//   };
// }

// const Modals = ({
//   isUsersModalOpen,
//   setIsUsersModalOpen,
//   isBusinessesModalOpen,
//   setIsBusinessesModalOpen,
//   isActivitiesModalOpen,
//   setIsActivitiesModalOpen,
//   isContactFormsModalOpen,
//   setIsContactFormsModalOpen,
//   isCountriesModalOpen,
//   setIsCountriesModalOpen,
//   isCitiesModalOpen,
//   setIsCitiesModalOpen,
//   isBookingModalOpen,
//   setIsBookingModalOpen,
//   data,
// }: ModalsProps) => {
//   return (
//     <>
//       <Modal
//         isOpen={isUsersModalOpen}
//         closeModal={() => setIsUsersModalOpen(false)}
//         title="Manage Users"
//         description="Manage and view all users."
//       >
//         <p className="mb-6">Total Users: {data.users}</p>
//         <div className="flex justify-center space-x-4">
//           <Button
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
//             onClick={() => setIsUsersModalOpen(false)}
//           >
//             OK
//           </Button>
//           <Button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700">
//             More Details
//           </Button>
//         </div>
//       </Modal>

//       <Modal
//         isOpen={isBusinessesModalOpen}
//         closeModal={() => setIsBusinessesModalOpen(false)}
//         title="Manage Businesses"
//         description="Manage and view all businesses."
//       >
//         <p className="mb-6">Total Businesses: {data.businesses}</p>
//         <div className="flex justify-center space-x-4">
//           <Button
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
//             onClick={() => setIsBusinessesModalOpen(false)}
//           >
//             OK
//           </Button>
//           <Button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700">
//             More Details
//           </Button>
//         </div>
//       </Modal>

//       <Modal
//         isOpen={isActivitiesModalOpen}
//         closeModal={() => setIsActivitiesModalOpen(false)}
//         title="Manage Activities"
//         description="Track all activities."
//       >
//         <p className="mb-6">Total Activities: {data.activities}</p>
//         <div className="flex justify-center space-x-4">
//           <Button
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
//             onClick={() => setIsActivitiesModalOpen(false)}
//           >
//             OK
//           </Button>
//           <Button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700">
//             More Details
//           </Button>
//         </div>
//       </Modal>

//       <Modal
//         isOpen={isContactFormsModalOpen}
//         closeModal={() => setIsContactFormsModalOpen(false)}
//         title="Manage Messages of Contact Form"
//         description="View and respond to contact form submissions."
//       >
//         <p className="mb-6">Total Messages: {data.contactForms}</p>
//         <div className="flex justify-center space-x-4">
//           <Button
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
//             onClick={() => setIsContactFormsModalOpen(false)}
//           >
//             OK
//           </Button>
//           <Button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700">
//             More Details
//           </Button>
//         </div>
//       </Modal>

//       <Modal
//         isOpen={isCountriesModalOpen}
//         closeModal={() => setIsCountriesModalOpen(false)}
//         title="Manage Countries"
//         description="Manage the list of countries."
//       >
//         <p className="mb-6">Total Countries: {data.countries}</p>
//         <div className="flex justify-center space-x-4">
//           <Button
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
//             onClick={() => setIsCountriesModalOpen(false)}
//           >
//             OK
//           </Button>
//           <Button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700">
//             More Details
//           </Button>
//         </div>
//       </Modal>

//       <Modal
//         isOpen={isCitiesModalOpen}
//         closeModal={() => setIsCitiesModalOpen(false)}
//         title="Manage Cities"
//         description="Manage the list of cities."
//       >
//         <p className="mb-6">Total Cities: {data.cities}</p>
//         <div className="flex justify-center space-x-4">
//           <Button
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
//             onClick={() => setIsCitiesModalOpen(false)}
//           >
//             OK
//           </Button>
//           <Button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700">
//             More Details
//           </Button>
//         </div>
//       </Modal>

//       <Modal
//         isOpen={isBookingModalOpen}
//         closeModal={() => setIsBookingModalOpen(false)}
//         title="Manage Booking"
//         description="Overall booking details."
//       >
//         <p className="mb-6">Accepted: {data.booking.accepted}</p>
//         <p className="mb-6">Declined: {data.booking.declined}</p>
//         <p className="mb-6">Total Profit: {data.booking.totalProfit}</p>
//         <div className="flex justify-center space-x-4">
//           <Button
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
//             onClick={() => setIsBookingModalOpen(false)}
//           >
//             OK
//           </Button>
//           <Button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700">
//             More Details
//           </Button>
//         </div>
//       </Modal>
//     </>
//   );
// };

// export default Modals;

import React, { useState } from "react";
import Modal from "./Modal"; // Adjust the import based on your file structure
import Button from "./Button"; // Adjust the import based on your file structure
import ChartComponent from "./ChartComponent"; // Adjust the import based on your file structure

interface ModalsProps {
  isUsersModalOpen: boolean;
  setIsUsersModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isBusinessesModalOpen: boolean;
  setIsBusinessesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isActivitiesModalOpen: boolean;
  setIsActivitiesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isContactFormsModalOpen: boolean;
  setIsContactFormsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isCountriesModalOpen: boolean;
  setIsCountriesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isCitiesModalOpen: boolean;
  setIsCitiesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isBookingModalOpen: boolean;
  setIsBookingModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  data: {
    users: number;
    businesses: number;
    activities: number;
    contactForms: number;
    countries: number;
    cities: number;
    booking: {
      accepted: number;
      declined: number;
      totalProfit: string;
    };
  };
}

const Modals: React.FC<ModalsProps> = ({
  isUsersModalOpen,
  setIsUsersModalOpen,
  isBusinessesModalOpen,
  setIsBusinessesModalOpen,
  isActivitiesModalOpen,
  setIsActivitiesModalOpen,
  isContactFormsModalOpen,
  setIsContactFormsModalOpen,
  isCountriesModalOpen,
  setIsCountriesModalOpen,
  isCitiesModalOpen,
  setIsCitiesModalOpen,
  isBookingModalOpen,
  setIsBookingModalOpen,
  data,
}) => {
  const [isMoreDetailsModalOpen, setIsMoreDetailsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const openMoreDetailsModal = (category: string) => {
    setSelectedCategory(category);
    setIsMoreDetailsModalOpen(true);
  };

  return (
    <>
      <Modal
        isOpen={isUsersModalOpen}
        closeModal={() => setIsUsersModalOpen(false)}
        title="Manage Users"
        description="Manage and view all users."
      >
        <p className="mb-6">Total Users: {data.users}</p>
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsUsersModalOpen(false)}
          >
            OK
          </Button>
          <Button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={() => openMoreDetailsModal("users")}
          >
            More Details
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isBusinessesModalOpen}
        closeModal={() => setIsBusinessesModalOpen(false)}
        title="Manage Businesses"
        description="Manage and view all businesses."
      >
        <p className="mb-6">Total Businesses: {data.businesses}</p>
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsBusinessesModalOpen(false)}
          >
            OK
          </Button>
          <Button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={() => openMoreDetailsModal("businesses")}
          >
            More Details
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isActivitiesModalOpen}
        closeModal={() => setIsActivitiesModalOpen(false)}
        title="Manage Activities"
        description="Track all activities."
      >
        <p className="mb-6">Total Activities: {data.activities}</p>
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsActivitiesModalOpen(false)}
          >
            OK
          </Button>
          <Button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={() => openMoreDetailsModal("activities")}
          >
            More Details
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isContactFormsModalOpen}
        closeModal={() => setIsContactFormsModalOpen(false)}
        title="Manage Contact Forms"
        description="View and manage all contact forms."
      >
        <p className="mb-6">Total Contact Forms: {data.contactForms}</p>
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsContactFormsModalOpen(false)}
          >
            OK
          </Button>
          <Button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={() => openMoreDetailsModal("contactForms")}
          >
            More Details
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isCountriesModalOpen}
        closeModal={() => setIsCountriesModalOpen(false)}
        title="Manage Countries"
        description="View and manage all countries."
      >
        <p className="mb-6">Total Countries: {data.countries}</p>
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsCountriesModalOpen(false)}
          >
            OK
          </Button>
          <Button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={() => openMoreDetailsModal("countries")}
          >
            More Details
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isCitiesModalOpen}
        closeModal={() => setIsCitiesModalOpen(false)}
        title="Manage Cities"
        description="View and manage all cities."
      >
        <p className="mb-6">Total Cities: {data.cities}</p>
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsCitiesModalOpen(false)}
          >
            OK
          </Button>
          <Button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={() => openMoreDetailsModal("cities")}
          >
            More Details
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isBookingModalOpen}
        closeModal={() => setIsBookingModalOpen(false)}
        title="Manage Bookings"
        description="View and manage all bookings."
      >
        <p className="mb-6">
          Total Bookings: {data.booking.accepted + data.booking.declined}
        </p>
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsBookingModalOpen(false)}
          >
            OK
          </Button>
          <Button
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={() => openMoreDetailsModal("booking")}
          >
            More Details
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={isMoreDetailsModalOpen}
        closeModal={() => setIsMoreDetailsModalOpen(false)}
        title={`More Details - ${selectedCategory}`}
        description={`Detailed view of ${selectedCategory}`}
      >
        <ChartComponent category={selectedCategory} data={data} />
        <div className="flex justify-center space-x-4">
          <Button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setIsMoreDetailsModalOpen(false)}
          >
            Close
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default Modals;
