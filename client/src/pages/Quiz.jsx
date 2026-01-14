// client/src/pages/Quiz.jsx
import { useEffect, useState } from "react";
import API from "../api";
import QuizCard from "../components/QuizCard";

export default function Quiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get("/quiz");
        setQuizzes(data);
      } catch (e) {
        console.error(e);
        alert("Failed to load quizzes");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Loading quizzes…</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Global Quizzes</h2>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {quizzes.map((q) => (
          <QuizCard key={q._id} quiz={q} />
        ))}
      </div>
    </div>
  );
}
