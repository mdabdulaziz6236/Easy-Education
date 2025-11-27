"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
const API = process.env.NEXT_PUBLIC_API_URL;

export default function CourseDetails() {
  const params = useParams();
  const [course, setCourse] = useState(null);
  useEffect(() => {
    fetch(`${API}/courses/${params.id}`).then(r => r.json()).then(setCourse);
  }, [params.id]);

  if (!course) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <button onClick={() => history.back()} className="btn btn-ghost">Back</button>
      <div className="card shadow p-4">
        <img src={course.image || "https://i.ibb.co/MCwKqkJ/course-sample.jpg"} alt={course.title} />
        <h1 className="text-2xl font-bold mt-4">{course.title}</h1>
        <p className="text-sm text-muted">{course.shortDescription}</p>
        <p className="mt-4">{course.fullDescription}</p>
        <div className="mt-4 text-sm">Price: {course.price ? `$${course.price}` : "Free"}</div>
      </div>
    </div>
  );
}
