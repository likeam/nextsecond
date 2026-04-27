"use client";
import React from "react";
import { useRouter } from "next/navigation";

const PageOne = () => {
  const router = useRouter();
  return (
    <div>
      <h1>Welcome to Page One</h1>
      <button onClick={() => router.push("/page2")}>Go to Page Two</button>
    </div>
  );
};

export default PageOne;
