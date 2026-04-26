import Navbar from "@/components/Navbar";
import Link from "next/link";

import React from "react";

const Home = () => {
  return (
    <div className=" bg-amber-900 min-h-screen flex flex-col items-center justify-center">
      <h1>Welcome to the Home Page</h1>
      <p className="text-white"> This is the Landing page of this website.</p>
      <Link href="/about" className="text-blue-500 hover:text-blue-700">
        About Us
      </Link>

      <Link href="/dashboard" className="text-blue-500 hover:text-blue-700">
        Dashboard
      </Link>
      <Navbar />
    </div>
  );
};

export default Home;
