import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axiosInstance from "./../config/axios.config";
import { API } from "../endpoints/EndPoints";
import { getCookie } from "../hooks/useGetCookie";
import { IActivity, IActivityPayload } from "./../interfaces/index";
import Skeleton from "@mui/material/Skeleton";
import { getInitials } from "../hooks/useGetInitials";
import { useInView } from "react-intersection-observer";
import Modal from "./../components/ui/Modal";
import Button from "./../components/ui/Button";
import Input from "./../components/ui/Input";
import axios, { CancelTokenSource } from "axios";
import { toast } from "react-hot-toast";
import AOS from "aos";
import "aos/dist/aos.css";

const Activities = () => {
  const [activitiey, setActivitiey] = useState<IActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedActivity, setSelectedActivity] = useState<IActivity | null>(
    null
  );
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  // ** Add Activity
  const [activityNameEn, setActivityNameEn] = useState("");
  const [activityNamePl, setActivityNamePl] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAddedNew, setIsAddedNew] = useState(false);
  const [isComingSoon, setIsComingSoon] = useState(false);
  const [isStarred, setIsStarred] = useState(false);
  const [labelNameSingularEn, setLabelNameSingularEn] = useState("");
  const [labelNameSingularPl, setLabelNameSingularPl] = useState("");
  const [labelNamePluralEn, setLabelNamePluralEn] = useState("");
  const [labelNamePluralPl, setLabelNamePluralPl] = useState("");
  const { t } = useTranslation();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const accessToken = getCookie("accessToken");
  useEffect(() => {
    const fetchActivitiesData = async () => {
      try {
        const { status, data } = await axiosInstance.get(`${API.ACTIVITIES}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        console.log(data);
        if (status === 200) {
          setActivitiey(data.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchActivitiesData();
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, [accessToken, image]);

  const handleView = (activity: IActivity) => {
    setSelectedActivity(activity);
    setIsViewModalOpen(true);
  };

  const handleEdit = (activity: IActivity) => {
    setSelectedActivity(activity);
    setIsEditModalOpen(true);
  };

  const handleDelete = (activity: IActivity) => {
    setSelectedActivity(activity);
    setIsDeleteModalOpen(true);
  };

  const handleAdd = () => {
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsEditModalOpen(false);

    // if (!selectedActivity) return;

    // let imageUrl = selectedActivity.logoPictureUrl;

    // if (image) {
    //   const formData = new FormData();
    //   formData.append("image", image);

    //   try {
    //     const response = await axiosInstance.post("/api/upload", formData, {
    //       headers: {
    //         Authorization: `Bearer ${accessToken}`,
    //         "Content-Type": "multipart/form-data",
    //       },
    //     });
    //     imageUrl = response.data.imageUrl;
    //   } catch (error) {
    //     console.error("Error uploading image:", error);
    //   }
    // }

    // const updatedActivity = {
    //   ...selectedActivity,
    //   localizedName: {
    //     en: (e.target as HTMLFormElement).activityNameEn.value,
    //     pl: (e.target as HTMLFormElement).activityNamePl.value,
    //   },
    //   logoPictureUrl: imageUrl,
    // };

    // try {
    //   await axiosInstance.put(
    //     `${API.ACTIVITIES}/${selectedActivity._id}`,
    //     updatedActivity,
    //     {
    //       headers: {
    //         Authorization: `Bearer ${accessToken}`,
    //       },
    //     }
    //   );
    //   setActivitiey((prevActivities) =>
    //     prevActivities.map((activity) =>
    //       activity._id === selectedActivity._id ? updatedActivity : activity
    //     )
    //   );
    // } catch (error) {
    //   console.error("Error updating activity:", error);
    // } finally {
    //   setIsEditModalOpen(false);
    // }
  };

  const handleDeleteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsDeleteModalOpen(false);
    // try {
    //   const response = await axiosInstance.delete(
    //     `/activities/${selectedActivity?._id}`
    //   );
    //   if (response.status === 200) {
    //     console.log("Activity deleted:", selectedActivity);
    //     setIsDeleteModalOpen(false);
    //     setActivitiey((prev) =>
    //       prev.filter((activity) => activity._id !== selectedActivity?._id)
    //     );
    //   } else {
    //     console.error("Failed to delete activity");
    //   }
    // } catch (error) {
    //   console.error("Error deleting activity:", error);
    // } finally {
    //   setIsDeleteModalOpen(false);
    // }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const getPresignedUrl = async (
    filename: string,
    accessToken: string,
    cancelToken: CancelTokenSource
  ) => {
    const { status, data } = await axiosInstance.get(
      `${API.ACTIVITY_PRESIGNED_URL}?filename=${filename}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cancelToken: cancelToken.token,
      }
    );
    if (status !== 200) {
      toast.error("Unexpected Error!");
      throw new Error("Failed to get pre-signed URL");
    }
    return data.payload.data;
  };

  const checkIfActivityExists = async (
    activityNameEn: string,
    activityNamePl: string,
    accessToken: string,
    cancelToken: CancelTokenSource
  ) => {
    const response = await axiosInstance.get(
      `${API.ACTIVITIES}?nameEn=${activityNameEn}&namePl=${activityNamePl}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cancelToken: cancelToken.token,
      }
    );
    return response.data.exists;
  };

  const addActivity = async (
    payload: IActivityPayload,
    accessToken: string,
    cancelToken: CancelTokenSource
  ): Promise<IActivity> => {
    const response = await axiosInstance.post(`${API.ADD_ACTIVITY}`, payload, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      cancelToken: cancelToken.token,
    });
    if (response.status === 201) {
      return response.data.data;
    }
    throw new Error("Failed to add activity");
  };

  const handleAddSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!image) {
      console.error("No image selected");
      return;
    }

    if (!accessToken) {
      console.error("No access token available");
      return;
    }

    const source = axios.CancelToken.source();

    try {
      const filename = image.name;
      const presignedData = await getPresignedUrl(
        filename,
        accessToken,
        source
      );

      const payload: IActivityPayload = {
        localizedName: {
          en: activityNameEn,
          pl: activityNamePl,
        },
        logoPictureUrl: presignedData.cloudFrontUrl,
        isStarred,
        isAddedNew,
        isComingSoon,
        labelNameSingular: {
          en: labelNameSingularEn,
          pl: labelNameSingularPl,
        },
        labelNamePlural: {
          en: labelNamePluralEn,
          pl: labelNamePluralPl,
        },
      };

      const activityExists = await checkIfActivityExists(
        activityNameEn,
        activityNamePl,
        accessToken,
        source
      );

      if (activityExists) {
        source.cancel("Activity already exists");
        toast.error("Activity already exists!");
        return;
      }

      const newActivity = await addActivity(payload, accessToken, source);
      console.log("New activity:", newActivity);

      if (
        newActivity &&
        newActivity.localizedName &&
        newActivity.localizedName.en
      ) {
        setActivitiey((prevActivities) => [...prevActivities, newActivity]);
        toast.success("Activity added successfully!");
      } else {
        throw new Error("Unexpected response structure");
      }
    } catch (error) {
      console.error("Error adding activity:", error);
      if (axios.isCancel(error)) {
        console.log("Request canceled:", error.message);
      } else if (error.response) {
        console.error("Error response:", error.response.data);
        console.error("Error status:", error.response.status);
        console.error("Error headers:", error.response.headers);

        if (error.response.data.event === "ACTIVITY_NAME_EXIST") {
          toast.error("Activity already exists!");
        }
      } else if (error.request) {
        console.error("Error request:", error.request);
      } else {
        console.error("Error message:", error.message);
      }
    } finally {
      setIsEditModalOpen(false);
    }
  };
  // const handleAddSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();

  //   if (!image) {
  //     console.error("No image selected");
  //     return;
  //   }
  //   const source = axios.CancelToken.source();
  //   try {
  //     // Step 1: Get the pre-signed URL
  //     const filename = image.name;
  //     const { status, data } = await axiosInstance.get(
  //       `${API.ACTIVITY_PRESIGNED_URL}?filename=${filename}`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${accessToken}`,
  //         },
  //         cancelToken: source.token,
  //       }
  //     );
  //     if (status !== 200) {
  //       throw new Error("Failed to get pre-signed URL");
  //     }
  //     // Step 3: Prepare the payload
  //     const payload = {
  //       localizedName: {
  //         en: activityNameEn,
  //         pl: activityNamePl,
  //       },
  //       logoPictureUrl: data.payload.data.cloudFrontUrl,
  //       isStarred,
  //       isAddedNew,
  //       isComingSoon,
  //       labelNameSingular: {
  //         en: labelNameSingularEn,
  //         pl: labelNameSingularPl,
  //       },
  //       labelNamePlural: {
  //         en: labelNamePluralEn,
  //         pl: labelNamePluralPl,
  //       },
  //     };

  //     // Step 4: Check if the data already exists
  //     const checkResponse = await axiosInstance.get(
  //       `${API.ACTIVITIES}?nameEn=${activityNameEn}&namePl=${activityNamePl}`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${accessToken}`,
  //         },
  //         cancelToken: source.token,
  //       }
  //     );

  //     console.log("Check response:", checkResponse.data);

  //     if (checkResponse.data.exists) {
  //       source.cancel("Activity already exists");
  //       toast.error("Activity already exists!");
  //       return;
  //     }

  //     // Step 5: Send the payload to the main endpoint
  //     const response = await axiosInstance.post(
  //       `${API.ADD_ACTIVITY}`,
  //       payload,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${accessToken}`,
  //           "Content-Type": "application/json",
  //         },
  //         cancelToken: source.token,
  //       }
  //     );
  //     console.log(response);
  //     if (response.status === 201) {
  //       setActivitiey((prevActivities) => [...prevActivities, response.data]);
  //       toast.success("Activity added successfully!");
  //     }
  //   } catch (error) {
  //     console.error("Error adding activity:", error);
  //     if (axios.isCancel(error)) {
  //       console.log("Request canceled:", error.message);
  //     } else if (error.response) {
  //       console.error("Error response:", error.response.data);
  //       console.error("Error status:", error.response.status);
  //       console.error("Error headers:", error.response.headers);

  //       // Check for specific error indicating activity already exists
  //       if (error.response.data.event === "ACTIVITY_NAME_EXIST") {
  //         toast.error("Activity already exists!");
  //       }
  //     } else if (error.request) {
  //       console.error("Error request:", error.request);
  //     } else {
  //       console.error("Error message:", error.message);
  //     }
  //   } finally {
  //     setIsEditModalOpen(false);
  //   }
  // };

  const skeletonCount = activitiey.length || 15;
  return (
    <>
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-orange-600">Activities</h1>
          <Button
            className="bg-orange-600 text-white px-4 py-2 rounded"
            onClick={handleAdd}
          >
            + Add new Activity
          </Button>
        </div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">List of activities</h2>
          <span className="text-lg font-semibold">
            Total: <span className="text-orange-600">{activitiey.length}</span>
          </span>
        </div>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(skeletonCount)].map((_, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg overflow-hidden text-center p-4"
            >
              <Skeleton variant="rectangular" width="100%" height={128} />
              <div className="mt-4">
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="40%" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activitiey.map((item) => (
            <div
              key={item._id}
              className="border border-gray-300 rounded-lg overflow-hidden text-center p-2"
              ref={ref}
              data-aos="fade-up"
            >
              {inView && (
                <>
                  {item.logoPictureUrl ? (
                    <img
                      src={item.logoPictureUrl}
                      alt={item.localizedName.en}
                      className="w-full mt-2 h-32 object-contain"
                    />
                  ) : (
                    <div className="w-32 h-32 mt-2 flex items-center justify-center bg-gray-300 rounded-full mx-auto">
                      <span className="text-white text-2xl">
                        {getInitials(item.localizedName.en)}
                      </span>
                    </div>
                  )}

                  <div className="p-4">
                    <h3 className="text-lg font-semibold">
                      EN: {item.localizedName.en}
                    </h3>
                    <h3 className="text-lg font-semibold">
                      PL: {item.localizedName.pl}
                    </h3>
                  </div>
                  <div className="flex justify-between space-x-2 my-2 font-semibold">
                    <button
                      className="w-full text-blue-500 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 p-3"
                      onClick={() => handleView(item)}
                    >
                      {t("View")}
                    </button>
                    <button
                      className="w-full text-green-500 hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 p-3"
                      onClick={() => handleEdit(item)}
                    >
                      {t("Edit")}
                    </button>
                    <button
                      className="w-full text-red-500 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 p-3"
                      onClick={() => handleDelete(item)}
                    >
                      {t("Delete")}
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
          <div id="load-more" className="h-10"></div>
        </div>
      )}

      {/* View Modal */}
      {isViewModalOpen && selectedActivity && (
        <Modal
          isOpen={isViewModalOpen}
          closeModal={() => setIsViewModalOpen(false)}
          title="View Activity"
          description={`Viewing details for ${selectedActivity.localizedName.en}`}
        >
          <div className="font-semibold space-y-2">
            <p>Name (EN): {selectedActivity.localizedName.en}</p>
            <p>Name (PL): {selectedActivity.localizedName.pl}</p>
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
      {isEditModalOpen && selectedActivity && (
        <Modal
          isOpen={isEditModalOpen}
          closeModal={() => setIsEditModalOpen(false)}
          title="Edit Activity"
          description={`Editing details for ${selectedActivity.localizedName.en}`}
        >
          <form onSubmit={handleEditSubmit}>
            <div className="flex flex-col space-y-2">
              <div className="flex flex-col space-y-1">
                <label htmlFor="activityNameEn">Activity Name (EN)</label>
                <Input
                  id="activityNameEn"
                  type="text"
                  value={selectedActivity.localizedName.en}
                  onChange={(e) =>
                    setSelectedActivity({
                      ...selectedActivity,
                      localizedName: {
                        ...selectedActivity.localizedName,
                        en: e.target.value,
                      },
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Name (EN)"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="activityNamePl">Activity Name (PL)</label>
                <Input
                  id="activityNamePl"
                  type="text"
                  value={selectedActivity.localizedName.pl}
                  onChange={(e) =>
                    setSelectedActivity({
                      ...selectedActivity,
                      localizedName: {
                        ...selectedActivity.localizedName,
                        pl: e.target.value,
                      },
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Name (PL)"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="activityImage">Activity Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border border-gray-300 rounded p-2"
                />
                {imageUrl && <img src={imageUrl} alt="Activity" />}
              </div>
              <div className="flex justify-center space-x-2">
                <Button fullWidth>Edit</Button>
                <Button
                  variant={"cancel"}
                  fullWidth
                  onClick={() => setIsEditModalOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && selectedActivity && (
        <Modal
          isOpen={isDeleteModalOpen}
          closeModal={() => setIsDeleteModalOpen(false)}
          title="Delete Activity"
          description={`Are you sure you want to delete ${selectedActivity.localizedName.en}?`}
        >
          <form onSubmit={handleDeleteSubmit}>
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

      {/* Add New Activity Modal */}
      {isEditModalOpen && (
        <Modal
          isOpen={isEditModalOpen}
          closeModal={() => setIsEditModalOpen(false)}
          title="Add New Activity"
        >
          <form onSubmit={handleAddSubmit}>
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col space-y-1">
                <label htmlFor="activityNameEn">Activity Name (EN)</label>
                <Input
                  id="activityNameEn"
                  type="text"
                  value={activityNameEn}
                  onChange={(e) => setActivityNameEn(e.target.value)}
                  className="border border-gray-300 rounded p-2"
                  placeholder="Name (EN)"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="activityNamePl">Activity Name (PL)</label>
                <Input
                  id="activityNamePl"
                  type="text"
                  value={activityNamePl}
                  onChange={(e) => setActivityNamePl(e.target.value)}
                  className="border border-gray-300 rounded p-2"
                  placeholder="Name (PL)"
                />
              </div>
              <div className="flex space-x-4">
                <div className="flex flex-col space-y-1 w-1/2">
                  <label htmlFor="labelNameSingularEn">
                    Label Name Singular (EN)
                  </label>
                  <Input
                    id="labelNameSingularEn"
                    type="text"
                    value={labelNameSingularEn}
                    onChange={(e) => setLabelNameSingularEn(e.target.value)}
                    className="border border-gray-300 rounded p-2"
                    placeholder="Label Name Singular (EN)"
                  />
                </div>
                <div className="flex flex-col space-y-1 w-1/2">
                  <label htmlFor="labelNameSingularPl">
                    Label Name Singular (PL)
                  </label>
                  <Input
                    id="labelNameSingularPl"
                    type="text"
                    value={labelNameSingularPl}
                    onChange={(e) => setLabelNameSingularPl(e.target.value)}
                    className="border border-gray-300 rounded p-2"
                    placeholder="Label Name Singular (PL)"
                  />
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="flex flex-col space-y-1 w-1/2">
                  <label htmlFor="labelNamePluralEn">
                    Label Name Plural (EN)
                  </label>
                  <Input
                    id="labelNamePluralEn"
                    type="text"
                    value={labelNamePluralEn}
                    onChange={(e) => setLabelNamePluralEn(e.target.value)}
                    className="border border-gray-300 rounded p-2"
                    placeholder="Label Name Plural (EN)"
                  />
                </div>
                <div className="flex flex-col space-y-1 w-1/2">
                  <label htmlFor="labelNamePluralPl">
                    Label Name Plural (PL)
                  </label>
                  <Input
                    id="labelNamePluralPl"
                    type="text"
                    value={labelNamePluralPl}
                    onChange={(e) => setLabelNamePluralPl(e.target.value)}
                    className="border border-gray-300 rounded p-2"
                    placeholder="Label Name Plural (PL)"
                  />
                </div>
              </div>
              <div className="flex flex-col space-y-1">
                <label>Options</label>
                <div className="flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="isStarred"
                      name="option"
                      checked={isStarred}
                      onChange={() => {
                        setIsStarred(true);
                        setIsComingSoon(false);
                        setIsAddedNew(false);
                      }}
                      className="border border-gray-300 rounded p-2 h-4 w-4"
                    />
                    <label htmlFor="isStarred">Featured</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="isComingSoon"
                      name="option"
                      checked={isComingSoon}
                      onChange={() => {
                        setIsStarred(false);
                        setIsComingSoon(true);
                        setIsAddedNew(false);
                      }}
                      className="border border-gray-300 rounded p-2 h-4 w-4"
                    />
                    <label htmlFor="isComingSoon">Coming Soon</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="isAddedNew"
                      name="option"
                      checked={isAddedNew}
                      onChange={() => {
                        setIsStarred(false);
                        setIsComingSoon(false);
                        setIsAddedNew(true);
                      }}
                      className="border border-gray-300 rounded p-2 h-4 w-4"
                    />
                    <label htmlFor="isAddedNew">New</label>
                  </div>
                </div>
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="activityImage">Activity Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border border-gray-300 rounded p-2"
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-24 h-24 mt-2"
                  />
                )}
              </div>
              <div className="flex justify-center space-x-2">
                <Button type="submit" fullWidth>
                  Add new Activity
                </Button>
              </div>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default Activities;
