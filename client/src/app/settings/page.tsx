"use client";

import Header from "@/components/Header";
import React, { useState } from "react";
import { useGetAuthUserQuery, useUploadProfilePictureMutation } from "@/state/api";
import Image from "next/image";

const Settings = () => {
  const { data: authUser, isLoading } = useGetAuthUserQuery({});
  const [uploadProfilePicture, { isLoading: isUploading }] = useUploadProfilePictureMutation();
  const [file, setFile] = useState<File | null>(null);

  if (isLoading) return <div>Loading...</div>;

  const user = authUser?.user;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || !user?.userId) return;

    const formData = new FormData();
    formData.append("file", file);

    await uploadProfilePicture({ userId: user.userId, formData });
    setFile(null);
  };

  const labelStyles = "block text-sm font-medium dark:text-white";
  const textStyles =
    "mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 dark:text-white bg-gray-50 dark:bg-dark-tertiary";

  const profilePictureSrc = user?.profilePictureUrl
    ? user.profilePictureUrl.startsWith("http")
      ? user.profilePictureUrl
      : `/${user.profilePictureUrl}`
    : "https://via.placeholder.com/150";

  return (
    <div className="p-8">
      <Header name="Settings" />
      <div className="space-y-6 mt-6">
        <div>
          <label className={labelStyles}>Profile Picture</label>
          <div className="mt-2 flex items-center gap-4">
            <Image
              src={profilePictureSrc}
              alt="Profile"
              width={100}
              height={100}
              className="rounded-full object-cover w-24 h-24"
            />
            <div className="flex flex-col gap-2">
              <input type="file" accept="image/*" onChange={handleFileChange} className="dark:text-white" />
              <button
                onClick={handleUpload}
                disabled={!file || isUploading}
                className="bg-blue-primary text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50 w-fit"
              >
                {isUploading ? "Uploading..." : "Upload Picture"}
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className={labelStyles}>Username</label>
          <div className={textStyles}>{user?.username || "N/A"}</div>
        </div>
        <div>
          <label className={labelStyles}>Email</label>
          <div className={textStyles}>{user?.email || "N/A"}</div>
        </div>
        <div>
          <label className={labelStyles}>Team ID</label>
          <div className={textStyles}>{user?.teamId || "N/A"}</div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
