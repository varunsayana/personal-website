"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

const fieldStyle = "w-full rounded-md border bg-transparent px-3 shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none";

export default function ContactForm({ email }: { email: string }) {
  const [draftOpened, setDraftOpened] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")} · ${data.get("email")}`;
    const query = new URLSearchParams({ subject: "Portfolio inquiry", body });
    window.location.href = `${email}?${query.toString().replaceAll("+", "%20")}`;
    setDraftOpened(true);
  }

  return (
    <form onSubmit={submit} aria-label="Contact form">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="h-16">
          <label className="sr-only" htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" placeholder="Name" required maxLength={100} autoComplete="name" className={`${fieldStyle} h-9 py-1 text-base sm:text-sm`} />
        </div>
        <div className="h-16">
          <label className="sr-only" htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" placeholder="Email" required maxLength={254} autoComplete="email" className={`${fieldStyle} h-9 py-1 text-base sm:text-sm`} />
        </div>
        <div className="h-32 sm:col-span-2">
          <label className="sr-only" htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" placeholder="Share a project idea, ask a question, or just say hi." required rows={4} maxLength={3000} className={`${fieldStyle} min-h-[60px] resize-none py-2 text-base sm:text-sm`} />
        </div>
      </div>
      <button
        type="submit"
        className="mt-2 inline-flex h-9 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
      >
        Open email draft
        <Send aria-hidden="true" className="size-4" />
      </button>
      <p role="status" className={draftOpened ? "mt-4 text-xs text-muted-foreground" : "sr-only"}>
        {draftOpened && "Send the draft from your email app."}
      </p>
    </form>
  );
}
