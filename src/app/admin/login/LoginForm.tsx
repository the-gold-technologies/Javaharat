"use client";

import { useActionState, useEffect, useState, type FormEvent } from "react";
import { login, type FormState } from "../actions";
import { useToast } from "../components/Toast";
import { ui } from "../components/ui";

export default function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [invalid, setInvalid] = useState<{ email?: boolean; password?: boolean }>({});

  useEffect(() => {
    if (state.error) toast.error(state.error);
  }, [state.error, state.at, toast]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const trimmed = email.trim();
    if (!trimmed) {
      e.preventDefault();
      setInvalid({ email: true });
      toast.error("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      e.preventDefault();
      setInvalid({ email: true });
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!password) {
      e.preventDefault();
      setInvalid({ password: true });
      toast.error("Please enter your password.");
      return;
    }
    setInvalid({});
  };

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className={ui.label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="admin@jvaharat.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (invalid.email) setInvalid((x) => ({ ...x, email: false }));
          }}
          aria-invalid={invalid.email || undefined}
          autoFocus
          className={ui.input}
        />
      </div>
      <div>
        <label htmlFor="password" className={ui.label}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (invalid.password) setInvalid((x) => ({ ...x, password: false }));
          }}
          aria-invalid={invalid.password || undefined}
          className={ui.input}
        />
      </div>
      <button type="submit" disabled={pending} className={`${ui.btn} ${ui.primary} w-full py-3`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
