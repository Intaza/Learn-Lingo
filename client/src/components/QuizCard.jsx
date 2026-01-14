// client/src/components/QuizCard.jsx
import { Link } from "react-router-dom";

export default function QuizCard({ quiz }) {
  return (
    <Link
      to={`/quiz/${quiz._id}`}
      className="block p-4 bg-white rounded-lg shadow hover:shadow-md border"
    >
      <div className="font-semibold">{quiz.title}</div>
    </Link>
  );
}
