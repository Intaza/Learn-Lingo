// client/src/components/Flashcard.jsx
import { useState } from "react";

export default function Flashcard({ front, back, note }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped(f => !f)}
      className="cursor-pointer w-full sm:w-64 h-32 bg-white rounded-xl shadow p-4 flex flex-col justify-center items-center border hover:shadow-md transition"
    >
      {!flipped ? (
        <div className="text-center">
          <div className="text-2xl font-bold">{front}</div>
          {note ? <div className="text-xs text-gray-500 mt-1">{note}</div> : null}
          <div className="text-xs text-gray-400 mt-2">click to flip</div>
        </div>
      ) : (
        <div className="text-center">
          <div className="text-xl">{back}</div>
          <div className="text-xs text-gray-400 mt-2">click to flip</div>
        </div>
      )}
    </div>
  );
}
