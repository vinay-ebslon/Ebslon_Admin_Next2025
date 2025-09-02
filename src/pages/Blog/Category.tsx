import React, { useState } from "react";
import Datatablecommon from "../../_components/TableComponent/Datatablecommon";
import { BiSolidEdit } from "react-icons/bi";
import { FaRegTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  useDeleteBlogCategory,
  useGetAllBlogCategory,
} from "../../services/addblogcategory.service";
import toast from "react-hot-toast";
import { toastSuccess } from "../../utils/toast";

export default function Category() {
  const { data: res } = useGetAllBlogCategory();
  console.log(res, "data category");

  const { mutateAsync: deleteBanner } = useDeleteBlogCategory();

  const handleDelete = async (id: string | undefined) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this item?"
    );
    if (!isConfirmed) return;
    try {
      const { data: res } = await deleteBanner(id);
      if (res?.message) {
        toastSuccess(res.message);
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  // const handleDelete = async (id: string) => {
  //   if (window.confirm("Are you sure you want to delete this category?")) {
  //     try {
  //       const { data: res } = await deleteBanner(id);
  //       if (res) {
  //         toast.success("Category deleted successfully");
  //       }
  //     } catch (error) {
  //       toast.error("Failed to delete category");
  //     }
  //   }
  // };

  // Table column config
  const columns = [
    {
      name: "s.no",

      selector: (row: any, index: number) => index + 1,
    },
    {
      name: "Category Name",
      selector: (row: any) => row.categoryName,
      sortable: true,
    },

    {
      name: "Status",
      selector: (row: any) => row.status,
      cell: (row: any) => (
        <div className="flex items-end justify-end gap-2">
          {/* <button>
            <BiSolidEdit className="text-lg text-blue-500 cursor-pointer" />
          </button> */}
          <button onClick={() => handleDelete(row._id)} disabled={row.status}>
            <FaRegTrashAlt className="text-lg text-red-500 cursor-pointer" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="bg-white shadow-md p-7 rounded-lg">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold mb-4">User Table</h1>
            <Link
              to="/blog/addcategory"
              className="bg-[#fcaf46] px-4 py-3 rounded-lg text- hover:scale-105 text-black  trazition duration-300 ease-in-out"
            >
              Add Category
            </Link>
          </div>

          <Datatablecommon columns={columns} data={res?.data?.data} />
        </div>
      </div>
    </>
  );
}
