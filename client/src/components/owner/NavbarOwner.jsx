import React, { useContext } from "react";
import { dummyUserData } from "../../assets/assets";
import {Link} from 'react-router-dom'
import { AppContext } from "../../context/AppContext";
const NavbarOwner = () => {
  const {user} = useContext(AppContext)
  return (
    <div className="flex items-center justify-between px-6 md:px-10 py-5 text-gray-500 border-b border-borderColor relative transition-all">
      <Link to={'/'}></Link>
      <p>Xin chào, {user?.name || 'Owner'}</p>
    </div>
  );
};

export default NavbarOwner;
