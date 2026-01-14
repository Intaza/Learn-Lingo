import { useState } from "react";
import API from "../api";

export default function ResendVerification() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");

    try {
      const res = await API.post("/auth/resend-verification", { email });
      setMessage(res.data.message);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to resend verification email");
    }
  };

  return (
    <div className="p-8 max-w-sm mx-auto">
      <h2 className="text-2xl font-bold mb-4">Resend Verification</h2>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {error && <p className="text-red-600">{error}</p>}
        {message && <p className="text-green-600">{message}</p>}
        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Resend Verification Email
        </button>
      </form>
    </div>
  );
}
