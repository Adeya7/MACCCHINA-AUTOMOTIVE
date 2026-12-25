
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/client";

export default function DealerRegisterPage() {
  const [fullName, setFullName] = useState("");
  const [dealershipName, setDealershipName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setMessageType("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          data: {
            full_name: fullName.trim(),
            dealership_name: dealershipName.trim(),
            phone: phone.trim(),
          },
        },
      });

      if (error) {
        throw error;
      }

      if (data.user) {
        setMessage(
          "Your registration request has been received. Please check your email and follow the confirmation link to activate your account."
        );
        setMessageType("success");
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again."
      );
      setMessageType("error");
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
        padding: "40px 20px",
        background: "#0b0d10",
        color: "#f5f5f5",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          padding: "40px",
          border: "1px solid #272c32",
          borderRadius: "18px",
          background: "#12161b",
        }}
      >
        <div style={{ marginBottom: "32px" }}>
          <p
            style={{
              letterSpacing: "4px",
              fontSize: "13px",
              color: "#c6a76a",
              fontWeight: 700,
            }}
          >
            MACCHINA AUTOMOTIVE
          </p>

          <h1 style={{ fontSize: "32px", marginTop: "16px" }}>
            Create your dealer account
          </h1>

          <p
            style={{
              color: "#9ca3af",
              marginTop: "12px",
              lineHeight: 1.6,
            }}
          >
            Join MACCHINA Automotive and manage your vehicle inventory,
            enquiries and dealership profile from one workspace.
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <div style={{ display: "grid", gap: "18px" }}>
            <label>
              <span style={labelStyle}>Full name</span>
              <input
                style={inputStyle}
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
                required
              />
            </label>

            <label>
              <span style={labelStyle}>Dealership name</span>
              <input
                style={inputStyle}
                type="text"
                value={dealershipName}
                onChange={(e) => setDealershipName(e.target.value)}
                placeholder="Your dealership name"
                required
              />
            </label>

            <label>
              <span style={labelStyle}>Email address</span>
              <input
                style={inputStyle}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              <span style={labelStyle}>Phone number</span>
              <input
                style={inputStyle}
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+254..."
                autoComplete="tel"
                required
              />
            </label>

            <label>
              <span style={labelStyle}>Password</span>
              <input
                style={inputStyle}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password (minimum 8 characters)"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </label>
          </div>

          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              marginTop: "24px",
              fontSize: "14px",
              color: "#d1d5db",
              lineHeight: 1.7,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={privacyAccepted}
              onChange={(e) => setPrivacyAccepted(e.target.checked)}
              required
              style={{
                marginTop: "5px",
                accentColor: "#c6a76a",
                width: "17px",
                height: "17px",
                flexShrink: 0,
              }}
            />

            <span>
              I have read and acknowledge the{" "}
              <Link
                href="/privacy"
                target="_blank"
                style={{
                  color: "#c6a76a",
                  textDecoration: "underline",
                }}
              >
                MACCHINA Automotive Privacy Notice
              </Link>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "28px",
              padding: "15px",
              border: "none",
              borderRadius: "10px",
              background: loading ? "#9b8355" : "#c6a76a",
              color: "#101216",
              fontWeight: 700,
              fontSize: "15px",
              cursor: loading ? "wait" : "pointer",
            }}
          >
            {loading ? "Creating account..." : "Create dealer account"}
          </button>

          {message && (
            <p
              role="status"
              style={{
                marginTop: "18px",
                color: messageType === "success" ? "#86efac" : "#fca5a5",
                fontSize: "14px",
                lineHeight: 1.6,
              }}
            >
              {message}
            </p>
          )}
        </form>

        <p
          style={{
            color: "#9ca3af",
            fontSize: "13px",
            marginTop: "24px",
            textAlign: "center",
            lineHeight: 1.7,
          }}
        >
          Your account information is intended to be handled in accordance
          with our privacy notice and applicable data protection laws.
        </p>
      </div>
    </main>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "14px",
  fontWeight: 600,
  marginBottom: "8px",
  color: "#d1d5db",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  border: "1px solid #303741",
  borderRadius: "9px",
  background: "#0b0d10",
  color: "#f5f5f5",
  fontSize: "14px",
  outline: "none",
};
