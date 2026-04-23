import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <div>
          <h1>
            <h1>Logo</h1>
          </h1>
        </div>
        <div className="">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/portfolio">Portfolio</Link>
          </li>
        </div>
      </ul>
    </nav>
  );
};

export default Navbar;
