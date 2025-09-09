// import React from 'react'

import { NavLink, Outlet } from "react-router-dom";
import "../App.css";

export default function Header() {
  return (
    <div className="flex flex-col">
      <div className="flex gap-2.5">
        <NavLink to={"home"} end>
          Home
        </NavLink>
        <NavLink to={"product"}>Product</NavLink>
        <NavLink to={"detail"}>Detail</NavLink>
      </div>
      <div>
        <Outlet></Outlet>
      </div>
    </div>
  );
}
