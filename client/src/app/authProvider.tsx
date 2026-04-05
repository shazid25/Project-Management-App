"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

/* --- Types --- */
interface AuthUser {
  userId: number;
  username: string;
  email: string;
  profilePictureUrl?: string;
  teamId?: number;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (
    username: string,
    email: string,
    password: string
  ) => Promise<void>;
  signOut: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

/* --- Provider --- */
const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fields, setFields] = useState({
    username: "",
    email: "",
    password: "",
    confirm: "",
  });

  /* Rehydrate from localStorage on mount */
  useEffect(() => {
    const storedToken = localStorage.getItem("pm_token");
    const storedUser = localStorage.getItem("pm_user");
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persist = (t: string, u: AuthUser) => {
    localStorage.setItem("pm_token", t);
    localStorage.setItem("pm_user", JSON.stringify(u));
    setToken(t);
    setUser(u);
  };

  const signIn = async (email: string, password: string) => {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }
    persist(data.token, data.user);
  };

  const signUp = async (
    username: string,
    email: string,
    password: string
  ) => {
    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");
    
    // Automatically sign in after successful registration
    await signIn(email, password);
    setFields({ username: "", email: "", password: "", confirm: "" });
  };

  const signOut = () => {
    localStorage.removeItem("pm_token");
    localStorage.removeItem("pm_user");
    setToken(null);
    setUser(null);
  };

  /* --- Auth Gate --- */
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setSuccess("");
      try {
        if (view === "login") {
          await signIn(fields.email, fields.password);
        } else {
          if (fields.password !== fields.confirm) {
            setError("Passwords do not match");
            return;
          }
          await signUp(fields.username, fields.email, fields.password);
        }
      } catch (err: any) {
        setError(err.message);
      }
    };

    const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setFields((prev) => ({ ...prev, [k]: e.target.value }));

    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            {/* Logo */}
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-500/30">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-white">
                {view === "login" ? "Welcome back" : "Create an account"}
              </h1>
              <p className="mt-1 text-sm text-blue-200/70">
                {view === "login"
                  ? "Sign in to your workspace"
                  : "Get started with your team"}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {view === "register" && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-blue-100">
                    Username
                  </label>
                  <input
                    type="text"
                    required
                    value={fields.username}
                    onChange={set("username")}
                    placeholder="johndoe"
                    className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-white/30 outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-blue-100">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={fields.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-white/30 outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-blue-100">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={fields.password}
                  onChange={set("password")}
                  placeholder="********"
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-white/30 outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                />
              </div>

              {view === "register" && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-blue-100">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={fields.confirm}
                    onChange={set("confirm")}
                    placeholder="********"
                    className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder-white/30 outline-none ring-blue-500 transition focus:border-blue-500 focus:ring-2"
                  />
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/20 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              {success && (
                <div className="rounded-xl border border-green-500/30 bg-green-500/20 px-4 py-3 text-sm text-green-300">
                  {success}
                </div>
              )}

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-500 active:scale-[0.98]"
              >
                {view === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            {/* Toggle */}
            <p className="mt-6 text-center text-sm text-blue-200/60">
              {view === "login"
                ? "Don't have an account?"
                : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setView(view === "login" ? "register" : "login");
                  setError("");
                  setSuccess("");
                  setFields({ username: "", email: "", password: "", confirm: "" });
                }}
                className="font-semibold text-blue-400 hover:text-blue-300"
              >
                {view === "login" ? "Register" : "Sign In"}
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, token, signIn, signUp, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
