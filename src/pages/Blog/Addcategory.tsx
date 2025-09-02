import React, { useState } from "react";
import CommenHeading from "../../_components/CommenHeading";
import { useAddBlogCategory } from "../../services/addblogcategory.service";
import { toastSuccess } from "../../utils/toast";
import { useNavigate } from "react-router-dom";

export default function Addcategory() {
  const navigate = useNavigate();
  const [categoryName, setCategoryName] = useState("");

  const { mutateAsync: addBlogCategory } = useAddBlogCategory();
  const handelsubmit = async (e: any) => {
    e.preventDefault();

    if (!categoryName) {
      alert("Please enter category name");
      return;
    }

    const { data: res } = await addBlogCategory({ categoryName });
    if (res) {
      toastSuccess(res.message);
      setCategoryName("");
      navigate("/blog/category/list"); // ✅ Correct usage
    }
  };

  return (
    <>
      <div className="bg-white shadow-md p-7 rounded-lg">
        <CommenHeading heading="Add Category" />
        <input
          type="text"
          className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm"
          placeholder="Category Name"
          onChange={(e) => setCategoryName(e.target.value)}
          value={categoryName}
        />
        <div className="flex items-end justify-end">
          <button
            className="bg-[#fcaf35] px-4 py-2 rounded-md text-black hover:scale-105 transition duration-300 ease-in-out mt-4"
            onClick={handelsubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </>
  );
}
