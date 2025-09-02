import React from "react";
import DataTable from "react-data-table-component";
import Datatablecommon from "../../_components/TableComponent/Datatablecommon";
import { BiSolidEdit } from "react-icons/bi";
import { FaRegTrashAlt } from "react-icons/fa";
import imgcricle from "../../assets/img/logo.png";

export default function ViewTestimonial() {
  const data = [
    {
      id: 1,
      name: "John Doe",
      Designation: "Developer",
      Technology: "Sco",
      img: imgcricle,
      date: "2022-01-01",
      message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      status: "Active",
    },
    {
      id: 1,
      name: "John Doe",
      Designation: "Developer",
      Technology: "Sco",
      img: imgcricle,
      date: "2022-01-01",
      message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      status: "Active",
    },
    {
      id: 1,
      name: "John Doe",
      Designation: "Developer",
      Technology: "Sco",
      date: "2022-01-01",
      img: imgcricle,
      message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      status: "Active",
    },
  ];

  // Table column config
  const columns = [
    {
      name: "Image",
      selector: (row: any) => (
        <img
          src={row.img}
          alt="avatar"
          className="w-10 h-10 rounded-full border border-gray-300"
        />
      ),
      width: "10%",
    },
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
      width: "10%",
    },
    {
      name: "Designation",
      selector: (row: any) => row.Designation,
      width: "15%",
    },
    {
      name: "Technology",
      selector: (row: any) => row.Technology,
      width: "15%",
    },
    {
      name: "Date",
      selector: (row: any) => row.date,
      width: "10%",
    },
    {
      name: "Message",
      selector: (row: any) => row.message,
      width: "30%",
    },
    {
      name: "Status",
      selector: (row: any) => row.status,
      cell: (row: any) => (
        <div className="flex items-center gap-2">
          {/* <span
            className={`text-sm px-2 py-1 rounded ${
              row.status === "Active"
                ? "bg-green-200 text-green-800"
                : "bg-red-200 text-red-800"
            }`}
          >
            {row.status}
          </span> */}
          <button>
            <BiSolidEdit className="text-lg text-blue-500 cursor-pointer" />
          </button>
          <button>
            <FaRegTrashAlt className="text-lg text-red-500 cursor-pointer" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white shadow-md p-7 rounded-lg">
      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-4">User Table</h1>

        <Datatablecommon columns={columns} data={data} />
      </div>
    </div>
  );
}
