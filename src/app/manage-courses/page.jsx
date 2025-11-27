"use client";
import useSWR from "swr";
import { useSession } from "next-auth/react";
import { useState } from "react";
const API = process.env.NEXT_PUBLIC_API_URL;
const fetcher = (url) => fetch(url).then(r => r.json());

export default function ManageCourses() {
  const { data: session } = useSession();
  const { data, mutate } = useSWR(`${API}/courses`, fetcher);
  const [deleting, setDeleting] = useState(null);

  if (!session) {
    if (typeof window !== "undefined") window.location.href = "/login";
    return <div>Redirecting to login...</div>;
  }

  const onDelete = async (id) => {
    if (!confirm("Delete this course?")) return;
    setDeleting(id);
    await fetch(`${API}/courses/${id}`, { method: "DELETE" });
    setDeleting(null);
    mutate();
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Manage Courses</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {data?.map((c) => (
          <div key={c._id} className="card p-4 shadow">
            <div className="flex gap-4">
              <img src={c.image || "https://i.ibb.co/MCwKqkJ/course-sample.jpg"} alt={c.title} width="120" />
              <div className="flex-1">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-sm">{c.shortDescription}</p>
                <div className="mt-2 flex gap-2">
                  <a className="btn btn-outline btn-sm" href={`/courses/${c._id}`}>View</a>
                  <button onClick={() => onDelete(c._id)} className="btn btn-error btn-sm" disabled={deleting === c._id}>{deleting === c._id ? "Deleting..." : "Delete"}</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
