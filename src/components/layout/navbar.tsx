import React from "react";

const Navbar = () => {
  return (
    <div className="bg-primary-500 h-16 sticky top-0 left-0">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-full">
        <div className="flex gap-2 items-center h-full">
          <div className="bg-gray-200 px-4 h-10 grid place-items-center">DATENSHI</div>
          <a className="bg-gray-200 px-4 h-10 grid place-items-center">LINK</a>
          <a className="bg-gray-200 px-4 h-10 grid place-items-center">LINK</a>
          <a className="bg-gray-200 px-4 h-10 grid place-items-center">LINK</a>
          <a className="bg-gray-200 px-4 h-10 grid place-items-center">LINK</a>
        </div>
        <div className="max-md:hidden flex">
          <input className="w-[300px] h-10" type="text" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
