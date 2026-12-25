
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(
          "Sign-in failed. Check your email and password, and make sure your email address has been verified."
        );
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setErrorMessage(
        "We couldn't complete your sign-in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 20px",
        background: "#101010",
        color: "#f5f1e8",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "440px",
          padding: "40px",
          border: "1px solid rgba(205, 170, 105, 0.25)",
          borderRadius: "12px",
          background: "#181818",
        }}
      >
        <Link
          href="/"
          style={{
            color: "#d6b477",
            textDecoration: "none",
            fontSize: "13px",
            letterSpacing: "2px",
            fontWeight: 700,
          }}
        >
          MACCHINA AUTOMOTIVE
        </Link>

        <h1
          style={{
            marginTop: "32px",
            marginBottom: "10px",
            fontSize: "30px",
            fontWeight: 600,
          }}
        >
          Welcome back
        </h1>

        <p
          style={{
            color: "#aaa49a",
            fontSize: "14px",
            lineHeight: 1.6,
            marginBottom: "28px",
          }}
        >
          Sign in to access your dealership workspace.
        </p>

        <form onSubmit={handleLogin}>
          <label
            htmlFor="email"
            style={{ display: "block", marginBottom: "8px", fontSize: "13px" }}
          >
            Email address
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            style={{
              width: "100%",
              padding: "13px",
              marginBottom: "20px",
              borderRadius: "6px",
              border: "1px solid #49443b",
              background: "#101010",
              color: "#fff",
              boxSizing: "border-box",
            }}
          />

          <label
            htmlFor="password"
            style={{ display: "block", marginBottom: "8px", fontSize: "13px" }}
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            style={{
              width: "100%",
              padding: "13px",
              marginBottom: "20px",
              borderRadius: "6px",
              border: "1px solid #49443b",
              background: "#101010",
              color: "#fff",
              boxSizing: "border-box",
            }}
          />

          {errorMessage && (
            <p
              role="alert"
              style={{
                color: "#ff9999",
                fontSize: "13px",
                lineHeight: 1.5,
                marginBottom: "16px",
              }}
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "6px",
              background: loading ? "#8e754c" : "#c9a66b",
              color: "#17130d",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p
          style={{
            marginTop: "26px",
            color: "#aaa49a",
            fontSize: "14px",
            textAlign: "center",
          }}
        >
          New to MACCHINA?{" "}
          <Link
            href="/auth/register"
            style={{ color: "#d6b477", textDecoration: "none" }}
          >
            Register your dealership
          </Link>
        </p>
      </section>
    </main>
  );
}


