"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: form.email,
        password: form.password,
      });
      setLoading(false);
      if (res?.error) {
        alert(res.error);
      } else {
        router.push("/");
      }
    } catch (err) {
      setLoading(false);
      alert("Login failed");
    }
  };

  const googleLogin = async () => {
    await signIn("google");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500 dark:from-cyan-400 dark:to-indigo-400">
          Welcome Back
        </h1>

        <form onSubmit={onSubmit} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-pink-500 dark:from-cyan-400 dark:to-indigo-400 text-white dark:text-gray-900 py-3 rounded-xl font-bold shadow-lg hover:scale-[1.02] hover:shadow-xl transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <button
          onClick={googleLogin}
          className="flex mt-5 justify-center items-center w-full gap-3 mb-6 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-white font-semibold shadow-md hover:shadow-lg transition"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 512 512"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#4285F4"
              d="M256 128c35 0 66 12 90 32l68-68C384 42 324 16 256 16 149 16 60 91 32 192l78 60c12-38 46-64 82-64z"
            />
            <path
              fill="#34A853"
              d="M32 192l78 60c20-52 70-88 126-88 35 0 66 12 90 32l68-68C384 42 324 16 256 16 149 16 60 91 32 192z"
            />
            <path
              fill="#FBBC05"
              d="M256 384c35 0 66-12 90-32l68 68c-50 46-110 72-178 72-107 0-196-75-224-176l78-60c20 52 70 88 126 88z"
            />
            <path
              fill="#EA4335"
              d="M480 256c0-12-1-24-3-36H256v72h124c-6 32-24 60-52 80l80 62c48-46 75-110 75-178z"
            />
          </svg>
          Continue with Google
        </button>

        <p className="text-center mt-4 text-gray-600 dark:text-gray-300">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-indigo-600 dark:text-cyan-400 font-semibold hover:underline"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
