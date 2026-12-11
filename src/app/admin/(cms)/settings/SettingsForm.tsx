"use client";

import { useState, useTransition } from "react";
import { useToast } from "../../components/Toast";
import { Field, Icons, ui } from "../../components/ui";
import { updateAdminProfile } from "./actions";

function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  autoComplete,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  autoComplete: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative mt-2">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${ui.input} !mt-0 pr-11`}
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "Hide password" : "Show password"}
        title={show ? "Hide password" : "Show password"}
        className="text-ink/45 hover:text-ink absolute top-1/2 right-2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full transition-colors"
      >
        {show ? <Icons.eyeOff className="size-4" /> : <Icons.eye className="size-4" />}
      </button>
    </div>
  );
}

export default function SettingsForm({
  initialName,
  initialEmail,
}: {
  initialName: string;
  initialEmail: string;
}) {
  const toast = useToast();
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const res = await updateAdminProfile({
          name,
          email,
          currentPassword,
          newPassword,
          confirmPassword,
        });
        if (!res.ok) {
          toast.error(res.error);
          return;
        }
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        toast.success(res.message);
      } catch {
        toast.error("Could not update profile. Please try again.");
      }
    });
  };

  return (
    <form onSubmit={onSubmit} className={`${ui.card} space-y-8 p-6 sm:p-8`} noValidate>
      {/* 1. Administrator Information */}
      <section className="space-y-5">
        <div className="border-ink/8 flex items-start gap-3.5 border-b pb-4">
          <span className="bg-plum/8 text-plum grid size-10 shrink-0 place-items-center rounded-2xl">
            <Icons.user className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-2xl">1. Administrator Information</h2>
            <p className="text-ink/55 mt-0.5 text-xs">
              Primary contact details for this administrator account.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full Name" htmlFor="admin-name">
            <input
              id="admin-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jvaharat Admin"
              className={ui.input}
            />
          </Field>
          <Field label="Email Address" htmlFor="admin-email">
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@jvaharat.com"
              className={ui.input}
            />
          </Field>
        </div>
      </section>

      {/* 2. Change Password */}
      <section className="space-y-5">
        <div className="border-ink/8 flex items-start gap-3.5 border-b pb-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-red-50 text-red-600">
            <Icons.lock className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-2xl">2. Change Password</h2>
            <p className="text-ink/55 mt-0.5 text-xs">
              Update your login password. Leave blank if you do not want to change it.
            </p>
          </div>
        </div>

        <Field label="Current Password" htmlFor="current-password">
          <PasswordInput
            id="current-password"
            value={currentPassword}
            onChange={setCurrentPassword}
            placeholder="Leave blank to keep unchanged"
            autoComplete="current-password"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="New Password" htmlFor="new-password">
            <PasswordInput
              id="new-password"
              value={newPassword}
              onChange={setNewPassword}
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
          </Field>
          <Field label="Confirm New Password" htmlFor="confirm-password">
            <PasswordInput
              id="confirm-password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Repeat new password"
              autoComplete="new-password"
            />
          </Field>
        </div>
      </section>

      <div className="border-ink/8 border-t pt-5">
        <button
          type="submit"
          disabled={pending}
          className={`${ui.btn} ${ui.primary} w-full py-3.5`}
        >
          {pending ? "Updating…" : "Update Profile"}
        </button>
      </div>
    </form>
  );
}
