"use client";

import InstagramLogo from "@/components/InstagramLogo";
import { useState } from "react";

const FOOTER_LINKS = [
  "Meta",
  "About",
  "Blog",
  "Jobs",
  "Help",
  "API",
  "Privacy",
  "Terms",
  "Locations",
  "Instagram Lite",
  "Meta AI",
  "Threads",
  "Contact uploading and non-users",
  "Meta Verified",
];

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const canSubmit = username.trim().length > 0 && password.length > 0 && !loading;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setMessage(null);
    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage({ type: "error", text: data.error || "Something went wrong" });
        return;
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1013]">
      {/* Desktop: two columns ~60% / 40% */}
      <div className="flex-1 flex flex-col lg:flex-row lg:min-h-[calc(100vh-100px)]">
        {/* Left panel - logo, slogan, image (#0b1013) - hidden on mobile */}
        <div className="hidden lg:flex lg:w-[60%] lg:flex-col lg:items-center lg:justify-center lg:py-12 lg:px-12 lg:bg-[#0b1013]">
          <div className="relative w-full max-w-[420px]">
            <div className="absolute left-0 top-0 flex items-center gap-2">
              <InstagramLogo className="w-8 h-8 shrink-0" />
              <span className="text-white text-xl font-medium tracking-tight">Instagram</span>
            </div>
            <p className="mt-24 text-[1.6rem] text-white font-semibold text-center leading-tight tracking-tight">
              See everyday moments from your{" "}
              <span className="ig-gradient-text font-bold">close friends.</span>
            </p>
            <div className="relative mt-10 w-full h-[340px] overflow-hidden rounded-2xl">
              <img
                src="/img/reN9rvYdLTB.png"
                alt=""
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 flex flex-col lg:w-[40%] lg:min-h-0 lg:border-l border-[#363636] bg-[#121212]">
          <div className="w-full flex-1 flex flex-col items-center justify-center px-4 py-6 lg:py-8 lg:min-h-full bg-[#142127]">
            {/* Mobile: logo centered at top */}
            <div className="lg:hidden mt-8 mb-8 flex flex-col items-center">
              <InstagramLogo className="w-14 h-14" />
            </div>

            {/* Login content - pill-style on mobile, card on desktop */}
            <div className="w-full max-w-[350px] flex flex-col flex-1 lg:flex-initial lg:justify-center p-6 lg:p-8 rounded-xl lg:rounded-none border-0 bg-[#142127]">
              <h1 className="text-base font-semibold text-left text-white mb-6">
                Log in to Instagram
              </h1>

              <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                {message && (
                  <p className={`text-sm ${message.type === "ok" ? "text-green-400" : "text-red-400"}`}>
                    {message.text}
                  </p>
                )}
                <input
                  type="text"
                  placeholder="Mobile number, username or email address"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 text-base bg-[#1A2832] border border-[#4C5F72] rounded-xl lg:rounded-[8px] text-white placeholder:text-[#737373] focus:outline-none focus:border-[#525252]"
                  autoComplete="username"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 text-base bg-[#1A2832] border border-[#4C5F72] rounded-xl lg:rounded-[8px] text-white placeholder:text-[#737373] focus:outline-none focus:border-[#525252]"
                  autoComplete="current-password"
                />
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`w-full py-3 rounded-xl lg:rounded-[8px] font-semibold text-base mt-1 ${
                    canSubmit
                      ? "bg-[#0095f6] text-white hover:bg-[#1877f2] active:opacity-90"
                      : "bg-[#0095f6]/50 text-white/70 cursor-not-allowed"
                  } transition-colors`}
                >
                  {loading ? "Logging in" : "Log in"}
                </button>
              </form>

              <div className="mt-4 text-center">
                <a href="#" className="text-sm text-[#A8A8A8] hover:underline">
                  Forgotten password?
                </a>
              </div>

              <a
                href="#"
                className="mt-4 flex items-center justify-center w-full py-3 rounded-xl lg:rounded-[8px] border border-[#4C5F72] bg-transparent text-[#0095f6] text-base font-medium hover:bg-[#0095f6]/10 transition-colors"
              >
                Create new account
              </a>
            </div>

            <div className="mt-8 flex justify-center items-center gap-1.5">
              <img src="/img/meta-logo-facebook-svgrepo-com.svg" alt="" className="h-4 w-auto brightness-0 invert" aria-hidden />
              <span className="text-white text-sm">Meta</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-4 px-6 border-t border-[#363636] bg-[#0b1013]">
        <div className="flex flex-col items-center lg:flex-row lg:justify-between lg:items-start gap-3 max-w-5xl mx-auto">
          <div className="hidden lg:flex flex-wrap justify-center lg:justify-start items-center gap-x-2 text-[#A8A8A8] text-xs order-2 lg:order-1">
            <button type="button" className="hover:underline flex items-center gap-1">
              English (UK)
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M21 17.502a.997.997 0 0 1-.707-.293L12 8.913l-8.293 8.296a1 1 0 1 1-1.414-1.414l9-9.004a1.03 1.03 0 0 1 1.414 0l9 9.004A1 1 0 0 1 21 17.502Z"/></svg>
            </button>
            <span className="text-[#525252]">·</span>
            <span className="text-[#A8A8A8]">© 2026 Instagram from Meta</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-[#A8A8A8] text-xs order-1 lg:order-2">
            {FOOTER_LINKS.map((label) => (
              <a key={label} href="#" className="hover:underline">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
