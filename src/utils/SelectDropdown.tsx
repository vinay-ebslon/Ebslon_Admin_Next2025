import React from "react";
import Select from "react-select";

export default function SelectDropdown({
  dropdownlist,
  value,
  setValue,
}: {
  dropdownlist: any;
  value: any;
  setValue: any;
}) {
  const customStyles = {
    control: (base: any) => ({
      ...base,
      border: "1px solid #e5e7eb !important",
      boxShadow: "0 !important",
      color: "#737373",
      padding: "8px",
      fontFamily: "'Poppins', sans-serif",
      zindex: "9",
      minHeight: "40px",
      "&:hover": {
        border: "1px solid #e5e7eb !important",
      },

      menu: (provided: any) => ({
        ...provided,
        zIndex: 9999,
      }),

      menuPortal: (provided: any) => ({ ...provided, zIndex: 5 }),
    }),
    option: (base: any) => ({
      ...base,
      cursor: "pointer",
      background: "white",
      color: "#526b67d1",
      fontFamily: "'Poppins', sans-serif",
      zindex: "9",
      "&:hover": {
        backgroundColor: "#fcaf46",
        color: "#000",
        fontFamily: "'Poppins', sans-serif",
      },
    }),
  };
  return (
    <div>
      <Select
        options={dropdownlist}
        styles={customStyles}
        value={value}
        onChange={(val) => setValue(val)}
      />
    </div>
  );
}
