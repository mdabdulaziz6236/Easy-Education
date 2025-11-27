"use client";
import useSWR from "swr";
import Link from "next/link";
import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;
const fetcher = (url) => fetch(url).then((r) => r.json());

export default function CoursesPage() {
  const [q, setQ] = useState("");
  const { data, mutate } = useSWR(() => `${API}/courses?q=${encodeURIComponent(q)}`, fetcher);

  return (
    <div className="min-h-screen px-4 py-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      <h1 className="text-3xl font-extrabold mb-2 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-cyan-400 dark:to-indigo-400">
        Courses
      </h1>
      <p className="text-center mb-6 text-gray-700 dark:text-gray-300">
        Browse available courses and find the perfect one for you.
      </p>

      {/* Search */}
      <div className="flex flex-col md:flex-row gap-2 mb-8 max-w-2xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 focus:border-indigo-500 transition"
          placeholder="Search courses..."
        />
        <button
          onClick={() => mutate()}
          className="btn btn-primary bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white dark:from-cyan-400 dark:to-indigo-400 hover:scale-[1.02] transition transform font-bold px-6 py-2 rounded-lg shadow-md"
        >
          Search
        </button>
      </div>

      {/* Course Grid */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {!data && <div className="text-center col-span-full text-gray-700 dark:text-gray-300">Loading...</div>}
        {data?.length === 0 && <div className="text-center col-span-full text-gray-700 dark:text-gray-300">No courses found.</div>}
        {data?.map((c) => (
          <div
            key={c._id}
            className="card card-compact bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            <figure className="h-48 overflow-hidden">
              <img
                src={c.image || "https://i.ibb.co/MCwKqkJ/course-sample.jpg"}
                alt={c.title}
                className="w-full h-full object-cover transform hover:scale-105 transition"
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title text-lg font-bold text-gray-900 dark:text-gray-100">{c.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{c.shortDescription}</p>
              <div className="card-actions justify-between mt-4 items-center">
                <div className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">{c.price ? `$${c.price}` : "Free"}</div>
                <Link
                  href={`/courses/${c._id}`}
                  className="btn btn-sm bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white dark:from-cyan-400 dark:to-indigo-400 hover:scale-[1.05] transition transform"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
