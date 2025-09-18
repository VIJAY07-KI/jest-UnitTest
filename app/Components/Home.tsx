"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleNavigate = () => {
    router.push("/my-route"); 
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Home</h1>
      <p data-testid="description" className="mb-4">
        This is my description
      </p>
      <button
        onClick={handleNavigate}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Go to My Route
      </button>
    </div>
  );
}
