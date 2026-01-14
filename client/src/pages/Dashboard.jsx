import React, { useEffect, useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user, progress, setUser, setProgress } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [quizHistory, setQuizHistory] = useState([]);
  const [expandedIndex, setExpandedIndex] = useState(null); // 👈 track expanded quiz

  useEffect(() => {
    const fetchUserAndProgress = async () => {
      try {
        if (!user) {
          const resUser = await API.get("/auth/me");
          setUser(resUser.data.user);
        }

        const resProgress = await API.get("/progress/me");
        setProgress(resProgress.data.progress);
        setQuizHistory(resProgress.data.quizHistory || []);
      } catch (err) {
        console.error(err);
        setError("❌ Unauthorized. Please log in.");
      }
    };

    fetchUserAndProgress();
  }, []);

  if (error) return <h2>{error}</h2>;
  if (!user || !progress) return <p>Loading...</p>;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="text-lg">
        Welcome, {user.name} ({user.email})
      </p>

      {/* Progress */}
      <div className="mt-6 bg-gray-100 p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Your Progress</h2>
        <p>📘 Lessons Completed: {progress.lessonsCompleted}</p>
        <p>📝 Quizzes Attempted: {progress.quizzesAttempted}</p>
        <p>✅ Correct Answers: {progress.correctAnswers}</p>
        <p>❓ Total Questions Attempted: {progress.totalAnswers}</p>
        <p>📊 Accuracy: {progress.accuracy}%</p>
      </div>

      {/* Quiz history with expandable details */}
      <div className="mt-6 bg-gray-100 p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">📝 Recent Quiz History</h2>
        {quizHistory.length === 0 ? (
          <p className="text-gray-600">No quizzes attempted yet.</p>
        ) : (
          quizHistory
            .slice(-5) // last 5
            .reverse()
            .map((q, idx) => {
              const date = q.takenAt ? new Date(q.takenAt) : null;
              const isExpanded = expandedIndex === idx;

              return (
                <div
                  key={idx}
                  className="p-3 border rounded mb-3 bg-white shadow-sm"
                >
                  {/* Summary */}
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() =>
                      setExpandedIndex(isExpanded ? null : idx)
                    }
                  >
                    <div>
                      <p className="font-medium">
                        Quiz {quizHistory.length - idx}: {q.correct}/{q.total}
                      </p>
                      <p className="text-sm text-gray-600">
                        Taken on {date ? date.toLocaleString("en-GB") : "Unknown"}
                      </p>
                    </div>
                    <span className="text-blue-600 text-sm">
                      {isExpanded ? "▲ Hide" : "▼ Show"}
                    </span>
                  </div>

                  {/* Expanded details */}
                  {isExpanded && q.answers && (
                    <div className="mt-3 space-y-2">
                      {q.answers.map((a, i) => (
                        <div
                          key={i}
                          className={`p-2 border rounded ${
                            a.isCorrect ? "bg-green-50" : "bg-red-50"
                          }`}
                        >
                          <p>
                            <b>Q{i + 1}:</b> {a.question}
                          </p>
                          <p>
                            Your Answer:{" "}
                            <span
                              className={
                                a.isCorrect ? "text-green-600" : "text-red-600"
                              }
                            >
                              {a.selected}
                            </span>
                          </p>
                          {!a.isCorrect && (
                            <p>
                              Correct Answer:{" "}
                              <span className="text-green-700">
                                {a.correct}
                              </span>
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
        )}
      </div>
    </div>
  );
};

export default Dashboard;
