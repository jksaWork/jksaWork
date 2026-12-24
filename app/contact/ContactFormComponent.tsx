"use client";
import { FormEvent, useState } from "react";
import { HiLocationMarker, HiMail } from "react-icons/hi";
import { FaLinkedin } from "react-icons/fa";
import { MdKeyboardArrowRight } from "react-icons/md";
import { toast } from "react-toastify";
import { initialFormType } from "@/comon.types";
import { SectionTitle } from "@/components";
import { profile } from "@/constant";

const initialForm: initialFormType = {
  name: "",
  email: "",
  subject: "",
  content: "",
};

const contactInfo = [
  { icon: HiMail, label: profile.email, href: `mailto:${profile.email}` },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohammed-altigani-091766221",
  },
  { icon: HiLocationMarker, label: profile.location },
];

export default function ContactFormComponent() {
  const [form, setForm] = useState<initialFormType>(initialForm);
  const [sending, setSending] = useState(false);

  const sendMessage = async () => {
    const response = await fetch("/api/mail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!response.ok) {
      throw new Error("Mail request failed");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await toast.promise(sendMessage(), {
        pending: "Sending your message...",
        success: "Message sent. I'll get back to you soon.",
        error: "The message could not be sent. Please email me directly.",
      });
      setForm(initialForm);
    } catch {
      // The toast already shows the error.
    } finally {
      setSending(false);
    }
  };

  const changeInput = (name: keyof initialFormType, value: string) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  return (
    <>
      <SectionTitle center intro="Have a role, a project or a question? Send me a message.">
        Let&apos;s <span className="text-accent">talk</span>
      </SectionTitle>

      <ul className="mx-auto mb-8 flex max-w-3xl flex-wrap justify-center gap-3">
        {contactInfo.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              <Icon aria-hidden="true" className="text-accent" /> {item.label}
            </>
          );
          return (
            <li key={item.label}>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="chip py-2 text-sm hover:border-accent"
                >
                  {content}
                </a>
              ) : (
                <span className="chip py-2 text-sm">{content}</span>
              )}
            </li>
          );
        })}
      </ul>

      <form onSubmit={handleSubmit} className="mx-auto flex max-w-3xl flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            className="input"
            value={form.name}
            onChange={(e) => changeInput("name", e.target.value)}
            type="text"
            placeholder="Your name"
            required
          />
          <label className="sr-only" htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            className="input"
            value={form.email}
            onChange={(e) => changeInput("email", e.target.value)}
            type="email"
            placeholder="Your email"
            required
          />
        </div>
        <label className="sr-only" htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          className="input"
          value={form.subject}
          onChange={(e) => changeInput("subject", e.target.value)}
          type="text"
          placeholder="Subject"
          required
        />
        <label className="sr-only" htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          className="textarea"
          value={form.content}
          onChange={(e) => changeInput("content", e.target.value)}
          placeholder="Your message"
          required
        ></textarea>
        <button
          type="submit"
          disabled={sending}
          className="btn group relative flex max-w-[170px] items-center justify-center overflow-hidden rounded-full border border-white/60 px-8 transition-all hover:border-accent disabled:cursor-wait disabled:opacity-60"
        >
          <span className="absolute transition-all duration-500 group-hover:-translate-y-[100px]">
            {sending ? "Sending..." : "Send message"}
          </span>
          <span className="absolute translate-y-[100px] transition-all duration-500 group-hover:translate-y-0">
            <MdKeyboardArrowRight size="40" aria-hidden="true" />
          </span>
        </button>
      </form>
    </>
  );
}
