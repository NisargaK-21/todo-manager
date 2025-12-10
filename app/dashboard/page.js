"use client";

import { useEffect, useState } from "react";
import { authFeature } from "../core/firebaseApp";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = authFeature.onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <div className="max-w-3xl mx-auto">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Login Info</h1>

          <button
            className="bg-blue-500 rounded-xl p-2 w-[100px]"
            onClick={() => router.push("/login")}
          >
            Logout
          </button>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">User Info</h2>

          <p>Email: {user.email}</p>
          <p>User ID: {user.uid}</p>
          <p>Email Verified: {user.emailVerified ? "Yes" : "No"}</p>
        </div>

      </div>
    </div>
  );
}
