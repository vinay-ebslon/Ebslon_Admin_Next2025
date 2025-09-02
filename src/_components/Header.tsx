import React from "react";
import { FaUserAlt } from "react-icons/fa";
import { MdArrowBack } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <>
      <div className="bg-white px-4 py-6 shadow-lg flex justify-between items-center">
        <div onClick={() => navigate(-1)} className="cursor-pointer">
          <MdArrowBack className="w-5 h-5 text-primarycolor" />
        </div>
        <div className="">
          <FaUserAlt className="w-5 h-5 text-primarycolor" />
        </div>
      </div>
    </>
  );
}
