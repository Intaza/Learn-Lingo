// client/src/pages/Lessons.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get("/lessons");
        setLessons(data);
      } catch (e) {
        console.error(e);
        alert("Failed to load lessons");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Loading lessons…</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Lessons</h2>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {lessons.map((l) => (
          <Link
            key={l._id}
            to={`/lessons/${l._id}`}
            className="block p-4 bg-white rounded-lg shadow hover:shadow-md border"
          >
            <div className="font-semibold">{l.title}</div>
            <div className="text-xs text-gray-500 mt-1">Level: {l.level || "A1"}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
