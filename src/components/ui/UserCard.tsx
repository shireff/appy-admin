import React, { useState } from "react";
import { IUser } from "./../../interfaces/index";
import { useTranslation } from "react-i18next";
import { getInitials } from "./../../hooks/useGetInitials";
import Modal from "./Modal";
import Button from "./Button";
import Input from "./Input";
import { useInView } from "react-intersection-observer";

const UserCard = ({ user }: { user: IUser }) => {
  const { t } = useTranslation();
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editedUser, setEditedUser] = useState(user);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleView = () => {
    setIsViewModalOpen(true);
  };

  const handleEdit = () => {
    setIsEditModalOpen(true);
  };

  const handleDelete = () => {
    setIsDeleteModalOpen(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    // try {
    //   const response = await axiosInstance.put(`/users/${user.id}`, editedUser);
    //   if (response.status === 200) {
    //     console.log("User updated:", editedUser);
    //     setIsEditModalOpen(false);
    //   } else {
    //     console.error("Failed to update user");
    //   }
    // } catch (error) {
    //   console.error("Error updating user:", error);
    // }
  };

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    // try {
    //   const response = await axiosInstance.delete(`/users/${user.id}`);
    //   if (response.status === 200) {
    //     console.log("User deleted:", user);
    //     setIsDeleteModalOpen(false);
    //   } else {
    //     console.error("Failed to delete user");
    //   }
    // } catch (error) {
    //   console.error("Error deleting user:", error);
    // }
  };

  return (
    <>
      <div
        ref={ref}
        className="flex items-center mb-4 p-4 border border-gray-300 rounded-lg"
        data-aos="fade-up"
      >
        {inView && (
          <>
            <div className="w-[50px] h-[45px] rounded-full bg-gray-300 flex items-center justify-center mb-[55px] mr-4 overflow-hidden">
              {user.profilePictureUrl ? (
                <img
                  src={user.profilePictureUrl}
                  alt={`${t(user.name)}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white">{getInitials(t(user.name))}</span>
              )}
            </div>
            <div className="flex flex-col justify-between w-full">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold">{t(user.name)}</span>
                  <span className="text-sm text-gray-600 block">
                    {t(user.email)}
                  </span>
                  <span className="text-sm text-gray-600 block">
                    {t(user.phoneNumber)}
                  </span>
                </div>
              </div>
              <div className="flex justify-between space-x-2 mt-2 font-semibold">
                <button
                  className="w-full text-blue-500 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 p-3"
                  onClick={handleView}
                >
                  {t("View")}
                </button>
                <button
                  className="w-full text-green-500 hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 p-3"
                  onClick={handleEdit}
                >
                  {t("Edit")}
                </button>
                <button
                  className="w-full text-red-500 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 p-3 flex items-center justify-center"
                  onClick={handleDelete}
                >
                  <span className="mr-1">×</span> {t("Delete")}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* View Modal */}
      {isViewModalOpen && (
        <Modal
          isOpen={isViewModalOpen}
          closeModal={() => setIsViewModalOpen(false)}
          title="View User"
          description={`Viewing details for ${user.name}`}
        >
          <div className="font-semibold space-y-2">
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phoneNumber}</p>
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

      {/* Edit Edit */}
      {isEditModalOpen && (
        <Modal
          isOpen={isEditModalOpen}
          closeModal={() => setIsEditModalOpen(false)}
          title="Edit User"
          description={`Editing details for ${user.name}`}
        >
          <form onSubmit={handleEditSubmit}>
            <div className="flex flex-col space-y-2">
              <div className="flex flex-col space-y-1">
                <label htmlFor="userName">User Name</label>
                <Input
                  id="userName"
                  type="text"
                  value={editedUser.name}
                  onChange={(e) =>
                    setEditedUser({ ...editedUser, name: e.target.value })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Name"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="email">Email</label>
                <Input
                  id="email"
                  type="email"
                  value={editedUser.email}
                  onChange={(e) =>
                    setEditedUser({ ...editedUser, email: e.target.value })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Email"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="phone">Phone Number</label>
                <Input
                  id="phone"
                  type="text"
                  value={editedUser.phoneNumber}
                  onChange={(e) =>
                    setEditedUser({
                      ...editedUser,
                      phoneNumber: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded p-2"
                  placeholder="Phone Number"
                />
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
      {isDeleteModalOpen && (
        <Modal
          isOpen={isDeleteModalOpen}
          closeModal={() => setIsDeleteModalOpen(false)}
          title="Delete User"
          description={`Are you sure you want to delete ${user.name}?`}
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
    </>
  );
};

export default UserCard;
