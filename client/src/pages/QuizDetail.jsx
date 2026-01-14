// client/src/pages/QuizDetail.jsx
import { useEffect, useState, useContext } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../api";

export default function QuizDetail() {
  const { id } = useParams();
  const location = useLocation();

  // if quiz is passed via navigation state (lesson quiz)
  const quizFromState = location.state?.quiz || null;

  const [quiz, setQuiz] = useState(quizFromState);
  const [loading, setLoading] = useState(!quizFromState); // only load if not passed
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const { setProgress } = useContext(AuthContext);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    if (!quiz && id) {
      (async () => {
        try {
          const { data } = await API.get(`/quiz/${id}`);
          setQuiz(data);
        } catch (err) {
          console.error(err);
          alert("Failed to load quiz");
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [id, quiz]);

const handleAnswer = async (option) => {
  const currentQ = quiz.questions[current];
  const isCorrect = currentQ.answer === option;

  // Save the answer
  setAnswers((prev) => [
    ...prev,
    {
      question: currentQ.question,
      selected: option,
      correct: currentQ.answer,
      isCorrect,
    },
  ]);

  if (isCorrect) {
    setScore((prev) => prev + 1);
  }

  if (current + 1 < quiz.questions.length) {
    setCurrent(current + 1);
  } else {
    // Quiz finished
    const finalAnswers = [
      ...answers,
      {
        question: currentQ.question,
        selected: option,
        correct: currentQ.answer,
        isCorrect,
      },
    ];
    const finalScore = finalAnswers.filter((a) => a.isCorrect).length;

    setAnswers(finalAnswers);
    setScore(finalScore);
    setFinished(true);

    try {
      const { data } = await API.post("/progress/quiz-result", {
        quizId: quiz._id || quiz.lessonId,
        answers: finalAnswers, // ✅ send full answers array
      });
      setProgress(data.progress);
    } catch (err) {
      console.error("Failed to save quiz progress:", err);
    }
  }
};



  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setAnswers([]);  // start fresh for new attempt
    setFinished(false);
  };

  if (loading) return <div>Loading quiz…</div>;
  if (!quiz) return <div>Quiz not found</div>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{quiz.title}</h2>

      {!finished ? (
        <div>
          <div className="mb-4">
            <p className="font-medium">
              Question {current + 1} of {quiz.questions.length}
            </p>
            <p className="text-lg">{quiz.questions[current].question}</p>
          </div>

          <div className="space-y-2">
            {quiz.questions[current].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                className="block w-full text-left p-2 border rounded hover:bg-gray-100"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className="text-xl font-semibold mb-4">
            🎉 You scored {score} out of {quiz.questions.length}
          </p>

          <div className="space-y-3 mb-6">
            {answers.map((a, idx) => (
              <div key={idx} className="p-3 border rounded">
                <p><b>Q{idx + 1}:</b> {a.question}</p>
                <p>
                  Your Answer: {a.selected} {a.isCorrect ? "✅" : "❌"}
                </p>
                {!a.isCorrect && (
                  <p>Correct Answer: {a.correct}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <button onClick={restartQuiz} className="px-4 py-2 bg-blue-600 text-white rounded">
              Restart Quiz
            </button>
            {quizFromState ? (
              <Link to={`/lessons/${quiz.lessonId}`} className="px-4 py-2 bg-gray-600 text-white rounded">
                Back to Lesson
              </Link>
            ) : (
              <Link to="/quiz" className="px-4 py-2 bg-gray-600 text-white rounded">
                Back to Quizzes
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
