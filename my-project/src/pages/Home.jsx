import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 to-blue-500 text-white">
      <h1 className="text-4xl font-bold mb-8">Welcome to the Home Page</h1>
      <button
        onClick={() => navigate("/login")}
        className="bg-white text-blue-500 font-semibold py-2 px-6 rounded-lg shadow-lg hover:bg-gray-100 transition-colors"
      >
        Go to Login
      </button>
    </div>
  );
}
