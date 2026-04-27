"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Home = () => {
  const router = useRouter();
  console.log(router);
  return (
    <div>
      <button onClick={() => router.push("/colors")}>Go to Colors</button>
    </div>
  );
};

export default Home;
