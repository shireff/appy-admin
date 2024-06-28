import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axiosInstance from "../config/axios.config";
import { API } from "../endpoints/EndPoints";
import { getCookie } from "../hooks/useGetCookie";
import { IBusinesses } from "../interfaces/index";
import Skeleton from "@mui/material/Skeleton";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const HomePage = () => {
  const { t } = useTranslation();
  const [businesses, setBusinesses] = useState<IBusinesses[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // ** Image Viewer
  const [selectedImages, setSelectedImages] = useState<{ src: string }[]>([]);
  const [openModal, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  // const [modalContent, setModalContent] = useState<string>("");
  // ** Modals
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<IBusinesses | null>(
    null
  );
  // ** Search
  const [searchInput, setSearchInput] = useState<string>("");
  const [filteredBusinesses, setFilteredBusinesses] = useState<IBusinesses[]>(
    []
  );
  useEffect(() => {
    const fetchBusinessData = async () => {
      const accessToken = getCookie("accessToken");
      const params = {
        page: 1,
        limit: 1000,
      };

      try {
        const { data } = await axiosInstance.get(`${API.BUSINESS}`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          params: params,
        });
        setBusinesses(data.data);
        setFilteredBusinesses(data.data);

        setIsLoading(false);
      } catch (error) {
        setError(error);
        setIsLoading(false);
      }
    };
    fetchBusinessData();
  }, [getCookie, axiosInstance, API.BUSINESS]);

  const handleView = (business: IBusinesses) => {
    setSelectedBusiness(business);
    setIsViewModalOpen(true);
  };

  const handleEdit = (business: IBusinesses) => {
    setSelectedBusiness(business);
    setIsEditModalOpen(true);
  };

  const handleDelete = (business: IBusinesses) => {
    setSelectedBusiness(business);
    setIsDeleteModalOpen(true);
  };

  const handleBusinessEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditModalOpen(false);

    // if (!selectedBusiness) return;

    // const formData = new FormData();
    // formData.append("name", selectedBusiness.name);
    // formData.append(
    //   "serviceProviderBranchName",
    //   selectedBusiness.serviceProviderBranch.name
    // );
    // formData.append(
    //   "createdAt",
    //   selectedBusiness.serviceProviderBranch.createdAt
    // );
    // formData.append("bookingsCount", selectedBusiness.bookingsCount.toString());
    // formData.append("claimed", selectedBusiness.claimed.toString());
    // formData.append("isApproved", selectedBusiness.isApproved.toString());
    // formData.append("isRecommended", selectedBusiness.isRecommended.toString());
    // formData.append(
    //   "activitiesCount",
    //   selectedBusiness.serviceProviderBranchActivitiesCount.toString()
    // );
    // if (selectedBusiness.image) {
    //   selectedBusiness.image.forEach((image, index) => {
    //     formData.append(`images[${index}]`, image);
    //   });
    // }

    // try {
    //   const response = await axiosInstance.put(
    //     `/api/businesses/${selectedBusiness._id}`,
    //     formData,
    //     {
    //       headers: {
    //         "Content-Type": "multipart/form-data",
    //       },
    //     }
    //   );
    //   if (response.status === 200) {
    //     console.log("Business updated successfully");
    //     setIsEditModalOpen(false);
    //   }
    // } catch (error) {
    //   console.error("Error updating business:", error);
    // } finally {
    //   setIsEditModalOpen(false);
    // }
  };

  const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && selectedBusiness) {
      setSelectedBusiness({
        ...selectedBusiness,
        image: Array.from(e.target.files),
      });
    }
  };

  const handleBusinessDeleteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDeleteModalOpen(false);
    // if (!selectedBusiness) return;

    // try {
    //   // Replace with your API endpoint
    //   const response = await axiosInstance.delete(
    //     `/api/businesses/${selectedBusiness._id}`
    //   );
    //   if (response.status === 200) {
    //     console.log("Business deleted successfully");
    //     setIsDeleteModalOpen(false);
    //   }
    // } catch (error) {
    //   console.error("Error deleting business:", error);
    // } finally {
    //   setIsDeleteModalOpen(false);
    // }
  };

  useEffect(() => {
    handleSearch();
  }, [searchInput, businesses]);

  const handleSearch = () => {
    if (searchInput === "") {
      setFilteredBusinesses(businesses);
    } else {
      const filtered = businesses.filter((business) => {
        const nameMatch = business.name
          .toLowerCase()
          .includes(searchInput.toLowerCase());
        const approvalMatch =
          searchInput.toLowerCase() === "approved" && business.isApproved;
        const unapprovalMatch =
          searchInput.toLowerCase() === "not approved" && !business.isApproved;
        return nameMatch || approvalMatch || unapprovalMatch;
      });
      setFilteredBusinesses(filtered);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleFilter = (filter: string) => {
    if (filter === "all") {
      setFilteredBusinesses(businesses);
    } else if (filter === "approved") {
      setFilteredBusinesses(
        businesses.filter((business) => business.isApproved)
      );
    } else if (filter === "unapproved") {
      setFilteredBusinesses(
        businesses.filter((business) => !business.isApproved)
      );
    }
  };

  const handleImageClick = (pics: string[], index: number) => {
    setSelectedImages(pics.map((pic) => ({ src: pic })));
    setPhotoIndex(index);
    setIsOpen(true);
  };

  const skeletonCount = businesses.length || 15;
  return (
    <div className="p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold mb-4">{t("Businesses")}</h1>
        <h1 className="text-2xl font-bold mb-4">
          {t("Razem")}:{" "}
          <span className="text-[#f2751a]">{businesses.length}</span>
        </h1>
      </div>
      <div className="flex flex-col lg:justify-between lg:items-center md:flex-row md:flex-wrap md:justify-center mb-4">
        <div className="flex flex-wrap justify-center space-x-2 mb-4 md:mb-0">
          <div className="px-4 py-2 rounded">{t("Change view to:")}</div>
          <button
            className="bg-gray-200 px-4 py-2 rounded"
            onClick={() => handleFilter("all")}
          >
            {t("All")}
          </button>
          <button
            className="bg-gray-200 px-4 py-2 rounded"
            onClick={() => handleFilter("approved")}
          >
            {t("Approved")}
          </button>
          <button
            className="bg-gray-200 px-4 py-2 rounded"
            onClick={() => handleFilter("unapproved")}
          >
            {t("Unapproved")}
          </button>
        </div>
        <div className="relative w-full sm:w-full md:w-full lg:w-[50%] md:mt-0 lg:mb-8">
          <input
            type="text"
            placeholder="Search..."
            value={searchInput}
            onChange={handleInputChange}
            className="p-2 border rounded w-full"
          />
          <button className="absolute right-2 top-2 text-orange-500">
            <FontAwesomeIcon icon={faSearch} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          [...Array(skeletonCount)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden p-4"
            >
              <Skeleton
                variant="rectangular"
                width="100%"
                height="50%"
                className="mb-4 p-3"
              />
              <div className="flex flex-col justify-between w-full">
                <Skeleton variant="text" width="60%" className="mb-2" />
                <Skeleton variant="text" width="80%" className="mb-2" />
                <Skeleton variant="text" width="40%" className="mb-2" />
              </div>
              <div className="flex justify-between mt-4">
                <Skeleton variant="text" width="30%" className="mb-2" />
                <Skeleton variant="text" width="30%" className="mb-2" />
                <Skeleton variant="text" width="30%" className="mb-2" />
              </div>
            </div>
          ))
        ) : filteredBusinesses.length === 0 ? (
          <div className="text-center text-gray-500 mt-4">
            {t("No unapproved businesses found.")}
          </div>
        ) : (
          filteredBusinesses.map((business) => (
            <div
              key={business._id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              {business.serviceProviderBranch.pics.length > 0 && (
                <img
                  src={business.serviceProviderBranch.pics[0]}
                  alt={`${business.name} pic`}
                  className="w-full h-[250px] object-cover cursor-pointer"
                  onClick={() =>
                    handleImageClick(business.serviceProviderBranch.pics, 0)
                  }
                />
              )}
              <div className="p-6">
                <h2 className="text-2xl font-bold">{business.name}</h2>
                <span
                  className={`inline-block px-3 py-1 mt-2 text-sm font-semibold rounded-full ${
                    business.isApproved
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {business.isApproved ? t("Approved") : t("Not Approved")}
                </span>
                <div className="flex justify-between mt-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">
                      {business.bookingsCount}
                    </p>
                    <p className="text-sm text-gray-600">
                      {t("zarezerwowane")}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">
                      {business.claimed ? 1 : 0}
                    </p>
                    <p className="text-sm text-gray-600">{t("klienci")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">
                      {business.serviceProviderBranchActivitiesCount}
                    </p>
                    <p className="text-sm text-gray-600">{t("działania")}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  {t("created on the")}{" "}
                  {new Date(
                    business.serviceProviderBranch.createdAt
                  ).toLocaleDateString()}
                </p>
                <div className="flex flex-row sm:flex-row justify-between space-y-2 sm:space-y-0 sm:space-x-2 mt-4 font-semibold">
                  <button
                    className="w-full sm:w-auto text-blue-500 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 p-3"
                    onClick={() => handleView(business)}
                  >
                    {t("View")}
                  </button>
                  <button
                    className="w-full sm:w-auto text-green-500 hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 p-3"
                    onClick={() => handleEdit(business)}
                  >
                    {t("Edit")}
                  </button>
                  <button
                    className="w-full sm:w-auto text-red-500 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 p-3 flex items-center justify-center"
                    onClick={() => handleDelete(business)}
                  >
                    <span className="mr-1">×</span> {t("Delete")}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {openModal && (
        <Lightbox
          open={openModal}
          close={() => setIsOpen(false)}
          slides={selectedImages}
          index={photoIndex}
          on={{ view: ({ index }) => setPhotoIndex(index) }}
        />
      )}
      {/* View Modal */}
      {isViewModalOpen && selectedBusiness && (
        <Modal
          isOpen={isViewModalOpen}
          closeModal={() => setIsViewModalOpen(false)}
          title="View Business"
          description={`Viewing details for ${selectedBusiness.name}`}
        >
          <div className="font-semibold space-y-2">
            <p>Name: {selectedBusiness.name}</p>
            <p>Approved: {selectedBusiness.isApproved ? "Yes" : "No"}</p>
            <p>
              Created At:{" "}
              {new Date(
                selectedBusiness.serviceProviderBranch.createdAt
              ).toLocaleDateString()}
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIsViewModalOpen(false);
            }}
          >
            <Button fullWidth>OK</Button>
          </form>
        </Modal>
      )}
      {/* Edit Modal */}
      {isEditModalOpen && selectedBusiness && (
        <Modal
          isOpen={isEditModalOpen}
          closeModal={() => setIsEditModalOpen(false)}
          title="Edit Business"
          description={`Editing details for ${selectedBusiness.name}`}
        >
          <form onSubmit={handleBusinessEditSubmit}>
            <div className="font-semibold space-y-2">
              <div className="flex flex-col space-y-1">
                <label htmlFor="businessName">Name</label>
                <Input
                  id="businessName"
                  type="text"
                  value={selectedBusiness.name}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      name: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Name"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="branchName">Branch Name</label>
                <Input
                  id="branchName"
                  type="text"
                  value={selectedBusiness.serviceProviderBranch.name}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      serviceProviderBranch: {
                        ...selectedBusiness.serviceProviderBranch,
                        name: e.target.value,
                      },
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Branch Name"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="createdAt">Created At</label>
                <Input
                  id="createdAt"
                  type="text"
                  value={new Date(
                    selectedBusiness.serviceProviderBranch.createdAt
                  ).toLocaleDateString()}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      serviceProviderBranch: {
                        ...selectedBusiness.serviceProviderBranch,
                        createdAt: e.target.value,
                      },
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Created At"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="bookingsCount">Bookings Count</label>
                <Input
                  id="bookingsCount"
                  type="number"
                  value={selectedBusiness.bookingsCount}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      bookingsCount: Number(e.target.value),
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Bookings Count"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="claimed">Claimed</label>
                <select
                  id="claimed"
                  value={selectedBusiness.claimed ? "true" : "false"}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      claimed: e.target.value === "true",
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                >
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="isApproved">Approved</label>
                <select
                  id="isApproved"
                  value={selectedBusiness.isApproved ? "true" : "false"}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      isApproved: e.target.value === "true",
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                >
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="isRecommended">Recommended</label>
                <select
                  id="isRecommended"
                  value={selectedBusiness.isRecommended ? "true" : "false"}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      isRecommended: e.target.value === "true",
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                >
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="activitiesCount">Activities Count</label>
                <Input
                  id="activitiesCount"
                  type="number"
                  value={selectedBusiness.serviceProviderBranchActivitiesCount}
                  onChange={(e) =>
                    setSelectedBusiness({
                      ...selectedBusiness,
                      serviceProviderBranchActivitiesCount: Number(
                        e.target.value
                      ),
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Activities Count"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="images">Images</label>
                <input
                  id="images"
                  type="file"
                  multiple
                  onChange={(e) => handleImagesChange(e)}
                  className="border border-gray-300 rounded p-2"
                />
              </div>
            </div>
            <div className="flex justify-center mt-3 space-x-2">
              <Button fullWidth>Edit</Button>
              <Button
                variant={"cancel"}
                fullWidth
                onClick={() => setIsEditModalOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      )}
      {/* Delete Modal */}
      {isDeleteModalOpen && selectedBusiness && (
        <Modal
          isOpen={isDeleteModalOpen}
          closeModal={() => setIsDeleteModalOpen(false)}
          title="Delete Business"
          description={`Are you sure you want to delete ${selectedBusiness.name}?`}
        >
          <div className="font-semibold space-y-2">
            <p>Name: {selectedBusiness.name}</p>
            <p>Approved: {selectedBusiness.isApproved ? "Yes" : "No"}</p>
            <p>
              Created At:{" "}
              {new Date(
                selectedBusiness.serviceProviderBranch.createdAt
              ).toLocaleDateString()}
            </p>
          </div>
          <form onSubmit={handleBusinessDeleteSubmit}>
            <div className="flex justify-center space-x-2">
              <Button variant={"danger"} fullWidth>
                Yes, Delete
              </Button>
              <Button
                variant={"cancel"}
                fullWidth
                onClick={() => setIsDeleteModalOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default HomePage;
