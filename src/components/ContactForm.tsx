import { useState } from "react";
import { submissions } from "@wix/forms";

interface Props {
  formId: string;
}

const SESSION_TYPES = [
  { value: "group", label: "Morning group practice" },
  { value: "private", label: "Private 1:1 session" },
  { value: "other", label: "General inquiry" },
];

const EXPERIENCE_LEVELS = [
  { value: "first_time", label: "First time" },
  { value: "some_experience", label: "Some experience" },
  { value: "regular", label: "Regular practitioner" },
];

export default function ContactForm({ formId }: Props) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    preferred_session_type: "",
    experience_level: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const update = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const result = await submissions.createSubmission({
        formId,
        submissions: values,
      });
      if (result.status === "PENDING" || result.status === "CONFIRMED") {
        setStatus("success");
      } else {
        throw new Error("Unexpected status: " + result.status);
      }
    } catch (err) {
      console.error("[wix-forms] submission failed:", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-surface border border-border rounded p-8" role="status">
        <p className="font-display text-headline-sm text-primary mb-2">Noted.</p>
        <p className="text-text-muted">
          We will send you the meeting point and what to bring before your session.
        </p>
        <p className="text-caption text-text-muted mt-4">
          No spam, no mailing list. Just the details you need for the morning of your session.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block font-body text-label uppercase text-text mb-2">
            Name
          </label>
          <input
            id="name"
            required
            type="text"
            value={values.name}
            onChange={update("name")}
            className="w-full min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
          />
        </div>
        <div>
          <label htmlFor="email" className="block font-body text-label uppercase text-text mb-2">
            Email
          </label>
          <input
            id="email"
            required
            type="email"
            value={values.email}
            onChange={update("email")}
            className="w-full min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
          />
        </div>
      </div>

      <div>
        <label htmlFor="preferred_session_type" className="block font-body text-label uppercase text-text mb-2">
          Session interest
        </label>
        <select
          id="preferred_session_type"
          value={values.preferred_session_type}
          onChange={update("preferred_session_type")}
          className="w-full min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
        >
          <option value="">Select...</option>
          {SESSION_TYPES.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="experience_level" className="block font-body text-label uppercase text-text mb-2">
          Experience level
        </label>
        <select
          id="experience_level"
          value={values.experience_level}
          onChange={update("experience_level")}
          className="w-full min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
        >
          <option value="">Select...</option>
          {EXPERIENCE_LEVELS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block font-body text-label uppercase text-text mb-2">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          className="w-full bg-surface border border-border focus:border-primary rounded p-3 text-text resize-none"
        />
      </div>

      <button type="submit" disabled={status === "submitting"} className="btn btn-primary self-start">
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>

      {status === "error" && (
        <p className="text-sm" role="alert" style={{ color: "#ba1a1a" }}>
          Something went wrong. Please try again, or email hello@tidepoolmeditation.co.uk directly.
        </p>
      )}

      <p className="text-caption text-text-muted">
        No spam, no mailing list. Just the details you need for the morning of your session.
      </p>
    </form>
  );
}
