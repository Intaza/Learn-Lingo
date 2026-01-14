import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <h1 className="text-4xl font-bold text-blue-700">Welcome to Marathi Learn</h1>
      <p className="text-lg text-gray-700 max-w-xl">
        Learn Marathi in a simple and interactive way! 
        Practice lessons, test your knowledge with quizzes, 
        and track your progress easily.
      </p>

      {/* Call to Action buttons */}
      <div className="space-x-4">
        <Link
          to="/lessons"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700"
        >
          Start Learning
        </Link>
        <Link
          to="/quiz"
          className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700"
        >
          Take a Quiz
        </Link>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-10 w-full max-w-4xl">
        <div className="p-6 bg-white shadow rounded-lg">
          <h2 className="font-semibold text-lg">📘 Lessons</h2>
          <p className="text-gray-600">
            Step-by-step lessons designed for beginners.
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg">
          <h2 className="font-semibold text-lg">📝 Quizzes</h2>
          <p className="text-gray-600">
            Test your knowledge with interactive quizzes.
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg">
          <h2 className="font-semibold text-lg">📊 Dashboard</h2>
          <p className="text-gray-600">
            Track your progress and achievements.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
