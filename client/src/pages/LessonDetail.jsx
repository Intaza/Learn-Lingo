// client/src/pages/LessonDetail.jsx
import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";
import PronounceButton from "../components/PronounceButton";
import Flashcard from "../components/Flashcard";
import { AuthContext } from "../context/AuthContext";

export default function LessonDetail() {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);
  const [generatedQuiz, setGeneratedQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setProgress } = useContext(AuthContext);


  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get(`/lessons/${id}`);
        setLesson(data);

        // --- Auto-generate quiz from lesson items ---
        const items = data.items;
        if (items.length > 2) {
          const questions = items.slice(0, 5).map((it) => {
            // pick 3 random incorrect answers
            const wrong = items
              .filter((x) => x.en !== it.en)
              .sort(() => 0.5 - Math.random())
              .slice(0, 3)
              .map((x) => x.en);

            const options = [...wrong, it.en].sort(() => 0.5 - Math.random());

            return {
              question: `What is the meaning of "${it.mr}" in English?`,
              options,
              answer: it.en,
            };
          });

          setGeneratedQuiz({
            title: `${data.title} Quiz`,
            lessonId: data._id,
            questions,
          });
        }
      } catch (e) {
        console.error(e);
        alert("Failed to load lesson or quizzes");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div>Loading…</div>;
  if (!lesson) return <div>Lesson not found</div>;

const markLessonComplete = async () => {
  try {
    const { data } = await API.post("/progress/lesson-complete", { lessonId: lesson._id });
    setProgress(data.progress); // updates global user progress in context
    alert("✅ Lesson marked as completed!");
  } catch (err) {
    console.error(err);
    alert("Failed to mark lesson complete");
  }
};


  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{lesson.title}</h2>

      {/* Word list with pronounce */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Words & Phrases</h3>
        <ul className="space-y-2">
          {lesson.items.map((it, idx) => (
            <li key={idx} className="bg-white rounded border p-3 flex items-center justify-between">
              <div>
                <div className="text-lg font-bold">{it.mr}</div>
                <div className="text-sm text-gray-600">EN: {it.en}{it.hi ? ` • HI: ${it.hi}` : ""}</div>
                {it.note ? <div className="text-xs text-gray-500">{it.note}</div> : null}
              </div>
              <PronounceButton text={it.mr} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <Link to="/lessons" className="text-blue-600 underline">⬅ Back to Lessons</Link>
      </div>

      {/* Flashcards */}
      <div>
        <h3 className="font-semibold mb-2">Flashcards (tap to flip)</h3>
        <div className="flex flex-wrap gap-4">
          {lesson.items.map((it, idx) => (
            <Flashcard key={idx} front={it.mr} back={`${it.en}${it.hi ? ` / ${it.hi}` : ""}`} note={it.note} />
          ))}
        </div>
      </div>

      {/* Mark complete button */}
      <div className="mt-6">
        <button
          onClick={markLessonComplete}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          ✅ Mark Lesson Completed
        </button>
      </div>

      {/* Auto-generated quiz */}
      {generatedQuiz && (
        <div className="mt-8">
          <h3 className="font-semibold mb-2">Test Your Knowledge 🎯</h3>
          <Link
            to={`/quiz/${lesson._id}`}
            state={{ quiz: generatedQuiz }}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow"
          >
            Start {lesson.title} Quiz
          </Link>
        </div>
      )}
    </div>
  );
}
