import Link from "next/link";
import React from "react";

const Home = () => {
  return (
    <div>
      <Link href="/about" className=" bg-blue-400 text-white">
        About
      </Link>
      <br />
      <Link href="/portfolio" className=" bg-green-400 text-white">
        Portfolio
      </Link>
    </div>
  );
};

export default Home;
