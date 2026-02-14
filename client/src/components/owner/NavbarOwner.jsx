import React from "react";
import { dummyUserData } from "../../assets/assets";
import {Link} from 'react-router-dom'
const NavbarOwner = () => {
  const user = dummyUserData;
  return (
    <div className="flex items-center justify-between px-6 md:px-10 py-5 text-gray-500 border-b border-borderColor relative transition-all">
      <Link to={'/'}></Link>
    </div>
  );
};

export default NavbarOwner;
