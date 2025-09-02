import React from "react";
import Datatablecommon from "../../_components/TableComponent/Datatablecommon";
import { BiSolidEdit } from "react-icons/bi";
import { FaRegTrashAlt } from "react-icons/fa";
import { useDeleteBlog, useGetAllBlog } from "../../services/blog.service";
import { generateFilePath } from "../../services/url.service";
import { Link, useNavigate } from "react-router-dom";

export default function View() {
  const { data: res } = useGetAllBlog();
  const navigate = useNavigate();
  console.log(res, "blog data");

  const { mutateAsync: deleteBlog } = useDeleteBlog();

  const handleDelete = async (id: any) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (confirmDelete) {
      try {
        await deleteBlog(id);
        // Remove window.location.reload() as React Query will handle the refresh
      } catch (error) {
        console.error("Error deleting blog:", error);
      }
    }
  };

  const handleEditBlog = (id: any) => {
    navigate(`/blog/add/${id}`);
  };

  // Table column config
  const columns = [
    {
      name: "Image",
      selector: (row: any) => (
        <div>
          <img
            src={generateFilePath(row?.image || "")}
            alt="blog"
            className="w-10 h-10 rounded-full border border-gray-300 object-cover"
          />
        </div>
      ),
      width: "70px",
    },
    {
      name: "Category Name",
      selector: (row: any) => row.categoryName || "",
      sortable: true,
      width: "150px",
    },
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
      width: "270px",
    },
    {
      name: "slug",
      selector: (row: any) => row.slug,
      width: "170px",
    },
    {
      name: "Upload Schema",
      selector: (row: any) => row.uploadschema,
      width: "290px",
    },
    {
      name: "Meta Title",
      selector: (row: any) => row.metaname,
      width: "270px",
    },
    {
      name: "Robots Tag",
      selector: (row: any) => row.robotsTag,
      width: "170px",
    },
    {
      name: "Meta Short Description",
      selector: (row: any) => row.metashortdescription,
      width: "370px",
    },
    {
      name: "Author",
      selector: (row: any) => row.author,
      width: "170px",
    },
    {
      name: "Meta Keywords",
      selector: (row: any) => row.metakeywords,
      width: "370px",
    },
    {
      name: "Publisher",
      selector: (row: any) => row.publisher,
      width: "170px",
    },
    {
      name: "Description",
      selector: (row: any) => (
        <div>
          {row.description && (
            <div
              dangerouslySetInnerHTML={{
                __html: row.description.slice(0, 100).concat("...") ,
              }}
            ></div>
          )}
        </div>
      ),
      width: "470px",
    },
    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleEditBlog(row._id)}>
            <BiSolidEdit className="text-lg text-blue-500 cursor-pointer" />
          </button>
          <button onClick={() => handleDelete(row._id)}>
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
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold mb-4">Blog Table</h1>
            <Link
              to="/blog/add"
              className="bg-[#fcaf35] text-[#000] py-2 px-4 rounded hover:scale-110 transition duration-300 ease-in-out"
            >
              Add Blog
            </Link>
          </div>

          <Datatablecommon columns={columns} data={res?.data?.data || []} />
        </div>
      </div>
    </>
  );
}
