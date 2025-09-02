"use client";
import React, { useState } from "react";
import DataTable from "react-data-table-component";
import { BiSolidEdit } from "react-icons/bi";
import { FaEye, FaRegTrashAlt } from "react-icons/fa";

const Datatablecommon = ({ data, columns }: { data: any; columns: any }) => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  const customStyles: any = {
    table: {
      style: {
        // marginTop: "25px",
        borderTopLeftRadius: "8px",
        borderTopRightRadius: "8px",
        border: "1px solid #EAECF0",
        backgroundColor: "#FFF",
        boxShadow:
          "0px 0px 0px 0px rgba(16, 24, 40, 0.06), 0px 1px 8px 0px rgba(16, 24, 40, 0.10)",
        overflow: "visible !important",
      },
    },

    // rows: {
    //   highlightOnHoverStyle: {
    //     backgroundColor: "",
    //     borderBottomColor: "#FFFFFF",
    //     borderRadius: "1px",
    //     outline: "1px solid #FFFFFF",
    //   },
    // },

    headRow: {
      style: {
        borderBottomWidth: "1px",
        borderBottomColor: "transparent",
        borderBottomStyle: "solid",
        backgroundColor: "#fcaf35",
        borderTopLeftRadius: "10px",
        borderTopRightRadius: "10px",
      },
    },

    headCells: {
      style: {
        fontSize: "13px",
        fontWeight: "500",
        // color: '#667085',
        paddingLeft: "10px",
        border: "none",
        overflow: "unset",
        color: "#fff",
      },
    },

    cells: {
      style: {
        border: "none",
        borderBottomColor: "#FFFFFF",
        padding: "12px 12px",
        fontSize: "13px",
        fontWeight: "500",
        color: "#667085",
      },
    },
    pagination: {
      style: {
        borderBottomLeftRadius: "8px",
        borderBottomRightRadius: "8px",
        border: "1px solid #EAECF0",
        backgroundColor: "#FFF",
        boxShadow:
          " 0px 0px 0px 0px rgba(16, 24, 40, 0.06), 0px 1px 8px 0px rgba(16, 24, 40, 0.10)",
      },
    },
  };

  return (
    <>
      <DataTable
        customStyles={customStyles}
        columns={columns}
        data={data}
        paginationTotalRows={data?.length}
        pagination
        highlightOnHover
        // striped
        responsive
      />
    </>
  );
};

export default Datatablecommon;
