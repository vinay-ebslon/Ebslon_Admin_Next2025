import React, { useState } from "react";
import { toastError, toastSuccess } from "../../utils/toast";
export default function AddClienttestimonial() {
  const [name, setName] = useState("");
  const [Designation, setDesignation] = useState("");
  const [Technology, setTechnology] = useState("");
  const [Location, setLocation] = useState("");
  const [img, setimg] = useState();

  const handelsubmit = (e: any) => {
    e.preventDefault();
    try {
      if (!name) {
        toastError("Please Enter Name");
        return;
      }
      if (!Designation) {
        toastError("Please Enter Designation");
        return;
      }
      if (!Technology) {
        toastError("Please Enter Technology");
        return;
      }
      if (!Location) {
        toastError("Please Enter Location");
        return;
      }

      toastSuccess("Team added successfully");
      setName("");
      setDesignation("");
    } catch (error) {}
  };

  return (
    <div className="bg-white shadow-md p-7 rounded-lg">
      <h2 className="text-[25px] font-semibold mb-4">Client Testimonial</h2>
      <form action="" onSubmit={handelsubmit}>
        <div className="mb-4 grid grid-cols-2 gap-4">
          <div className="col-span-1">
            <label htmlFor="">Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="">Designation</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Designation"
              value={Designation}
              onChange={(e) => setDesignation(e.target.value)}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="">Technology</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Technology"
              value={Technology}
              onChange={(e) => setTechnology(e.target.value)}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="">Location</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Location"
              value={Location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="col-span-1">
            <label htmlFor="">image</label>
            <input
              type="file"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="image"
              accept="image/*"
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="col-span-1"></div>

          <div className="col-span-1">
            <textarea
              rows={5}
              cols={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
              placeholder="Message"

            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-[#fcaf35] px-4 py-2 rounded-md text-white"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
