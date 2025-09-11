import { Avatar } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";
import MailIcon from "@mui/icons-material/Mail";
import React from "react";

const Navbar = ({ dict }: { dict: any }) => {
  const isRTL = dict.metadata.dir === "rtl";

  return (
    <nav className="flex justify-between items-center gap-5 bg-secondary rounded-3xl py-3 px-5 shadow">
      <div className="relative rounded-3xl overflow-hidden ring-1 ring-gray-300 ">
        <input
          type="text"
          placeholder={dict.attributes.search}
          className="bg-white rounded-3xl focus:outline-0 py-2 px-5 w-96"
        />
        <div
          className={`absolute top-0 py-2 px-4 ${isRTL ? "left-0" : "right-0"}`}
        >
          <SearchIcon />
        </div>
      </div>

      <div className="flex gap-5 items-center">
        <NotificationsIcon />
        <MailIcon />
        <div className="flex gap-3 items-center">
          <p>James Bond</p>
          <Avatar alt="James Bond" src="/static/images/avatar/1.jpg" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
