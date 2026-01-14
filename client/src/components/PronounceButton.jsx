// client/src/components/PronounceButton.jsx
import { useEffect, useRef } from "react";

export default function PronounceButton({ text, lang = "mr-IN", rate = 0.95 }) {
  const voicesRef = useRef([]);

  useEffect(() => {
    // Load available voices
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();

    // Some browsers load voices async
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speak = () => {
    if (!window.speechSynthesis) {
      alert("❌ Speech synthesis not supported in this browser");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;

    // Pick best available voice
    const preferred =
      voicesRef.current.find(v => v.lang?.toLowerCase().includes("mr-in")) ||
      voicesRef.current.find(v => v.lang?.toLowerCase().includes("hi-in")) ||
      voicesRef.current.find(v => v.lang?.toLowerCase().includes("en-in"));

    if (preferred) utterance.voice = preferred;

    // Cancel any currently speaking utterance and play new one
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      onClick={speak}
      className="ml-2 px-2 py-1 text-sm rounded bg-blue-600 text-white hover:bg-blue-700"
      title="Play pronunciation"
    >
      🔊
    </button>
  );
}
