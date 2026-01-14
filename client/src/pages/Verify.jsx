// src/pages/Verify.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

export default function Verify() {
  const { token } = useParams();
  const [status, setStatus] = useState("Verifying...");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await API.get(`/auth/verify/${token}`);
        setStatus(res.data.message);

        // Redirect to login after success
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } catch (err) {
        setStatus(err.response?.data?.error || "Verification failed");
      }
    };
    verifyUser();
  }, [token, navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-64">
      <h2 className="text-xl font-bold">{status}</h2>
      <p className="mt-2 text-gray-600">Redirecting to login...</p>
    </div>
  );
}
