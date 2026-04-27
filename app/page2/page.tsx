"use client";
import { useRouter } from "next/navigation";
import React from "react";

const PageTwo = () => {
  const router = useRouter();
  return (
    <div>
      <h1>Welcome to Page Two</h1>
      <button onClick={() => router.push("/page1")}>Go to Page One</button>
    </div>
  );
};

export default PageTwo;
