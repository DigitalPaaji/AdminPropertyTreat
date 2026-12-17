
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiArrowRight,
  FiLock,
  FiMail,
  FiShield,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
} from "react-icons/fi";

import { adminApi } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await adminApi.login({
        email: email.trim(),
        password,
      });

      setStep("otp");
      setMessage("Verification code sent to your registered email.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await adminApi.verifyOtp({
        email: email.trim(),
        otp,
      });

      router.replace("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");
    setResending(true);

    try {
      await adminApi.resendOtp({ email: email.trim() });
      setMessage("A new verification code has been sent.");
      setOtp("");
    } catch (err) {
      setError(err.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6f5f2]">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">

        {/* Brand panel */}
        <section className="relative hidden overflow-hidden bg-[#c6382b] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
          <div className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full border border-white/15" />
          <div className="absolute -right-16 -top-16 h-[340px] w-[340px] rounded-full border border-white/15" />
          <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/15" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl font-bold text-[#c6382b]">
                PT
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-wide">
                  PROPERTY TREAT
                </h1>
                <p className="text-xs tracking-[.2em] text-white/70">
                  CANADA
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-xl">
            <p className="mb-5 text-xs font-semibold tracking-[.3em] text-white/70">
              SMART PROPERTY SOLUTIONS
            </p>

            <h2 className="text-5xl font-semibold leading-[1.12] xl:text-6xl">
              Your property.
              <br />
              Your expertise.
              <br />
              <span className="text-white/55">Your control.</span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-8 text-white/75">
              Manage your services, content and property solutions
              from one central workspace.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {["Protect", "Secure", "Style", "Automate"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/30 px-4 py-2 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

       <p className="relative z-10 text-xs text-white/60">
  © 2026 Property Treat Canada. All rights reserved.
</p>
        </section>

        {/* Login panel */}
        <section className="flex items-center justify-center px-5 py-12 sm:px-10">
          <div className="w-full max-w-[430px]">

            <div className="mb-12 lg:hidden">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c6382b] font-bold text-white">
                  PT
                </div>
                <div>
                  <h1 className="font-bold">PROPERTY TREAT</h1>
                  <p className="text-xs tracking-widest text-[#85817c]">
                    CANADA
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-9">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7e8e5] text-[#c6382b]">
                {step === "login" ? (
                  <FiLock size={23} />
                ) : (
                  <FiShield size={23} />
                )}
              </div>

              <p className="mb-3 text-xs font-bold tracking-[.22em] text-[#c6382b]">
                ADMINISTRATION
              </p>

              <h2 className="text-3xl font-semibold tracking-tight">
                {step === "login"
                  ? "Welcome back."
                  : "Verify your identity."}
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#85817c]">
                {step === "login"
                  ? "Sign in to manage your Property Treat website."
                  : `Enter the six-digit code sent to ${email}.`}
              </p>
            </div>

            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {message && (
              <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                {message}
              </div>
            )}

            {step === "login" ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Email address
                  </label>

                  <div className="relative">
                    {/* <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85817c]" /> */}
                    <input
                      type="email"
                      autoComplete="username"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@example.com"
                      className="admin-input pl-11"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Password
                  </label>

                  <div className="relative">
                    {/* <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85817c]" /> */}

                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="admin-input pl-11 pr-12"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85817c]"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>

                <button
                  disabled={loading}
                  className="primary-button w-full"
                  type="submit"
                >
                  {loading ? "Please wait..." : "Continue"}
                  {!loading && <FiArrowRight />}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Verification code
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    required
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    placeholder="000000"
                    className="admin-input text-center text-2xl font-semibold tracking-[.5em]"
                  />
                </div>

                <button
                  disabled={loading || otp.length !== 6}
                  className="primary-button w-full"
                  type="submit"
                >
                  {loading ? "Verifying..." : "Verify & Sign in"}
                  {!loading && <FiCheckCircle />}
                </button>

                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resending}
                  className="w-full py-2 text-sm font-semibold text-[#c6382b] disabled:opacity-50"
                >
                  {resending ? "Sending..." : "Resend verification code"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("login");
                    setOtp("");
                    setError("");
                    setMessage("");
                  }}
                  className="w-full text-sm text-[#85817c] hover:text-[#242321]"
                >
                  Back to login
                </button>
              </form>
            )}

            <div className="mt-12 border-t border-[#eae8e3] pt-6 text-center">
              <p className="text-xs text-[#85817c]">
                <FiShield className="mr-1 inline" />
                Secure administrator access
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
