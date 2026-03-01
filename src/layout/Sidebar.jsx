import React, { useEffect } from "react";
import { useRef } from "react";
// import { useSelector } from 'react-redux';
import { Link, useLocation } from "react-router-dom";
// import { RootState, getUserState } from "../../app/store";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const { pathname } = location;
  // const user = useSelector((state) => getUserState(state));

  const sidebar = useRef(null);
  useEffect(() => {
    const clickerHandler = ({ target }) => {
      if (window.innerWidth < 1024) {
        if (!sidebar.current) {
          return;
        }
        if (!sidebarOpen || sidebar.current.contains(target)) {
          return;
        }
        setSidebarOpen(false);
      }
    };
    document.addEventListener("click", clickerHandler);
    return () => document.removeEventListener("click", clickerHandler);
  });

  return (
    <aside
      ref={sidebar}
      className={`absolute left-0 bg-transparent z-[800] flex h-screen w-[226px] flex-col duration-300 ease-linear overflow-y-hidden sidebar-list text-nowrap mm:static s:absolute
      ${sidebarOpen ? "mm:w-100" : "mm:w-0"} 
      ${sidebarOpen ? "s:translate-x-0" : "s:-translate-x-full"}`}
    >
      <div className="flex items-center bg-transparent justify-center w-full min-h-[76px]">
        <Link
          to="/"
          className="cursor-pointer w-[78px] h-[36px] ms-9 mt-[2px]"
        />
      </div>

      <div className="sideBar h-full no-scrollbar flex flex-col justify-between overflow-y-auto duration-150 ease-linear pb-16">
        <ul className="sideHeader">
          <li>
            <Link
              to="/dashboard"
              className={`${(pathname === "/dashboard" || pathname === "/") && "active"} sidebarLink`}
            >
              <span className="ps-5">Dashboard</span>
            </Link>
          </li>

          <li>
            <Link
              to="/users"
              className={`${
                pathname.includes("/users") && "active"
              } sidebarLink`}
            >
              <span className="ps-5">Users</span>
            </Link>
          </li>

          <li>
            <Link
              to="/sales-database"
              className={`${
                pathname.includes("/sales-database") && "active"
              } sidebarLink`}
            >
              <span className="ps-5">Sales Database</span>
            </Link>
          </li>

          <li>
            <Link
              to="/leads"
              className={`${
                pathname.includes("/leads") && "active"
              } sidebarLink`}
            >
              <span className="ps-5">Lead Tracker</span>
            </Link>
          </li>

          <li>
            <Link
              to="/sales-performance"
              className={`${
                pathname.includes("/sales-performance") && "active"
              } sidebarLink`}
            >
              <span className="ps-5">Sales Performance</span>
            </Link>
          </li>

          <li>
            <Link
              to="/new-costing"
              className={`${
                pathname.includes("/new-costing") && "active"
              } sidebarLink`}
            >
              <span className="ps-5">New Costing</span>
            </Link>
          </li>

          <li>
            <Link
              to="/costings"
              className={`${
                pathname.includes("/costings") && "active"
              } sidebarLink`}
            >
              <span className="ps-5">Costings</span>
            </Link>
          </li>

          <li>
            <Link
              to="/quotation"
              className={`${
                pathname.includes("/quotation") && "active"
              } sidebarLink`}
            >
              <span className="ps-5">Quotation</span>
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}
