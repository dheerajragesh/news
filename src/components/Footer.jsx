import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-center py-5 mt-auto">
      <div className="container-fluid">
        <p className="mb-0 text-white">
          &copy; {new Date().getFullYear()} NewsApp. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;