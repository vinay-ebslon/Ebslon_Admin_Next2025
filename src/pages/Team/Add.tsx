import React, { useState } from "react";
import CommenHeading from "../../_components/CommenHeading";
import { toastError, toastSuccess } from "../../utils/toast";
import { CgLogIn } from "react-icons/cg";

export default function Add() {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const handelsubmit = (e:any ) => {
    e.preventDefault();
    try {
      if (!name) {
        toastError("Please enter name");
        return;
      }
      if (!image) {
        toastError("Please upload an image");
        return;
      }
      if (!designation) {
        toastError("Please enter designation");
        return;
      }

      // If validation passes
      toastSuccess("Team added successfully");
      setName("");
      setDesignation("");
      setImage(null);
      
    } catch (error) {}
  };
  return (
    <>
      <div className="bg-white shadow-md p-7 rounded-lg">
        <CommenHeading heading="Add Team" />

        <form onSubmit={handelsubmit} className="space-y-6 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1"> Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-1">Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    setImage(e.target.files[0]);
                  }
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="">
              <label className="block mb-1">Designation </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
                placeholder="Designation"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>
          </div>

          <div className="">
            <button
              type="submit"
              // type="submit"
              className="bg-[#fcaf35] px-4 py-2 rounded-md text-white"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
