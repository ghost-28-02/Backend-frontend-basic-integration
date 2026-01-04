"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [empData, setEmpData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getAllData = async () => {
    try {
      setIsLoading(true);
      const getPeoples = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/employees`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!getPeoples.ok) {
        throw new Error("Failed to fetch employees");
      }

      const res = await getPeoples.json();
      setEmpData(Array.isArray(res) ? res : res.data || []);
    } catch (error) {
      console.log(error);
      setEmpData([]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getAllData();
  }, []);

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name) => {
    const colors = [
      "bg-pink-500",
      "bg-blue-500",
      "bg-purple-500",
      "bg-green-500",
      "bg-red-500",
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="min-h-screen text-white pt-6 bg-gray-900">
      <div className="w-10/12 mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-2">Employees</h1>
            <p className="text-gray-400">
              This is a list of all employees. You can add new employees, edit
              or delete existing ones.
            </p>
          </div>
          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition cursor-pointer inline-block"
          >
            Add Employee
          </Link>
        </div>

        <div className="rounded-lg border border-gray-700 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-800 border-b border-gray-700">
                <th className="text-left px-6 py-4 text-gray-300 font-semibold">
                  Employee
                </th>
                <th className="text-left px-6 py-4 text-gray-300 font-semibold">
                  Title
                </th>
                <th className="text-left px-6 py-4 text-gray-300 font-semibold">
                  Role
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="3" className="px-6 py-8 text-center text-gray-400">
                    Loading employees...
                  </td>
                </tr>
              ) : empData.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-8 text-center text-gray-400">
                    No employees found
                  </td>
                </tr>
              ) : (
                empData.map((emp) => (
                  <tr
                    key={emp._id || emp.id}
                    className="border-b border-gray-700 hover:bg-gray-800 transition cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full ${getAvatarColor(
                            emp.name
                          )} flex items-center justify-center font-bold text-white text-sm`}
                        >
                          {getInitials(emp.name)}
                        </div>
                        <div>
                          <p className="font-medium text-white">{emp.name}</p>
                          <p className="text-sm text-gray-400">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-white">{emp.title}</p>
                        <p className="text-sm text-gray-400">{emp.department}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-300 uppercase text-sm font-medium">
                        {emp.role}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
