"use client";
import Link from "next/link";
import Image from "next/image";
import useSWR from "swr";

const API = process.env.NEXT_PUBLIC_API_URL;
const fetcher = (url) => fetch(url).then(res => res.json());

export default function LandingPage() {


  const { data: courses } = useSWR(`${API}/courses?limit=6`, fetcher);

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-black text-gray-900 dark:text-gray-100 min-h-screen">


      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-cyan-400 dark:to-indigo-400">
          Learn Anytime, Anywhere
        </h1>
        <p className="text-lg mb-6 text-gray-700 dark:text-gray-300">Access hundreds of courses online and boost your career.</p>
        <Link href="/courses" className="btn btn-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-cyan-400 dark:to-indigo-400 text-white hover:scale-105 transition">Get Started</Link>
      </section>

      {/* Courses */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Popular Courses</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {!courses ? (
            <p>Loading courses...</p>
          ) : courses.length === 0 ? (
            <p>No courses found.</p>
          ) : courses.map(c => (
            <div key={c._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-xl transition overflow-hidden">
              <Image src={c.image || "/images/course-sample.jpg"} alt={c.title} width={500} height={250} className="w-full h-48 object-cover hover:scale-105 transition-transform" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{c.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 line-clamp-2 mb-2">{c.shortDescription}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-indigo-600 dark:text-cyan-400">{c.price ? `$${c.price}` : "Free"}</span>
                  <Link href={`/courses/${c._id}`} className="btn btn-sm bg-indigo-600 dark:bg-cyan-400 text-white dark:text-gray-900 hover:scale-105 transition">Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banner / CTA */}
      <section className="max-w-7xl my-10 mx-auto px-4 py-20 text-center bg-indigo-600 dark:bg-cyan-400 text-white rounded-2xl shadow-lg">
        <h2 className="text-4xl font-bold mb-4">Start Learning Today!</h2>
        <p className="mb-6">Sign up and access all courses immediately.</p>
        <Link href="/register" className="btn btn-lg bg-white text-indigo-600 dark:text-gray-900 hover:scale-105 transition">Register Now</Link>
      </section>



    </div>
  );
}
