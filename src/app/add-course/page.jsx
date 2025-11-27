"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function AddCoursePage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    price: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);

  if (!session) {
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
    return <div>Redirecting to login...</div>;
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const body = { ...form, author: session.user };
      const res = await fetch(`${API}/courses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setLoading(false);
      alert("Course added successfully!");
      router.push("/manage-courses");
    } catch (err) {
      setLoading(false);
      alert("Error adding course");
    }
  };

  const inputClasses =
    "w-full px-4 py-2 rounded-lg border shadow-sm transition-all duration-200 " +
    "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 " +
    "focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 focus:border-indigo-500 dark:border-gray-700";

  const textareaClasses = inputClasses + " resize-none h-32";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-black p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-extrabold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-cyan-400 dark:to-indigo-400">
          Add a New Course
        </h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <input
            className={inputClasses}
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            className={inputClasses}
            placeholder="Short description"
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
          />
          <textarea
            className={textareaClasses}
            placeholder="Full description"
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
          />
          <input
            className={inputClasses}
            placeholder="Price "
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            className={inputClasses}
            placeholder="Image URL "
            required
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 
                         text-white font-bold rounded-lg shadow-lg hover:scale-[1.03] hover:shadow-xl transition-all duration-300
                         dark:from-cyan-400 dark:to-indigo-400 dark:text-gray-900 disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Saving..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
