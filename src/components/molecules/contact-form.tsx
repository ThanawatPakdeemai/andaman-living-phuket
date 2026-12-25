"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/atoms/icon";
import { useListingStore } from "@/stores/listing-store";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";

import { submitContact } from "@/app/[lang]/contact-us/contact-action";
import { site } from "@/lib/site";

const field =
  "w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary";

interface Props {
  /** "home" = Email/Title/Description, "support" = adds topic select, "compact" = sidebar on detail page */
  variant: "home" | "support" | "compact";
  defaultTitle?: string;
  titlePlaceholder: string;
  descPlaceholder: string;
  success: string;
}

export function ContactForm({ variant, defaultTitle = "", titlePlaceholder, descPlaceholder, success }: Props) {
  const t = useI18n().t.contactForm;
  const compact = variant === "compact";
  const prefill = useListingStore((s) => s.contactTitle);
  const [title, setTitle] = useState(defaultTitle);
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const active = useRef(false);
  const retry = useRef({ payload: "", id: "" });
  const input = compact ? field.replace("py-2.5", "py-2") : field;

  // "ฝากขาย / ปล่อยเช่า" in the search card pre-fills the subject here (adjust state during render, not in an effect).
  const [seen, setSeen] = useState(prefill);
  if (prefill !== seen) {
    setSeen(prefill);
    if (prefill) setTitle(prefill);
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (active.current) return;
        const form = e.currentTarget;
        const data = new FormData(form);
        const payload = JSON.stringify(Array.from(data.entries()));
        if (payload !== retry.current.payload) retry.current = { payload, id: crypto.randomUUID() };
        data.set("requestId", retry.current.id);
        active.current = true;
        setPending(true);
        setNotice("");
        try {
          const result = await submitContact(data);
          if (result.ok) {
            setNotice(`${success} • ${t.requestId} ${result.id}`);
            form.reset();
            setTitle(defaultTitle);
            retry.current = { payload: "", id: "" };
          } else setNotice(t.errors[result.error]);
        } catch {
          setNotice(t.errors.failed);
        } finally {
          active.current = false;
          setPending(false);
        }
      }}
      className={cn("flex flex-col", compact ? "gap-3" : "gap-4")}
    >
      <div className={cn(variant === "support" && "grid grid-cols-1 sm:grid-cols-2 gap-4")}>
        <label className={cn("flex flex-col", compact ? "gap-1" : "gap-1.5")}>
          <span className="font-label text-label-md text-light-on-surface">{t.email}</span>
          <input name="email" maxLength={254} type="email" required autoComplete="email" placeholder="name@example.com" className={input} />
        </label>
        {variant === "support" && (
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">{t.topic}</span>
            <select name="topic" className={field}>
              {/* the value stays Thai: it is what the staff read in the sheet and LINE */}
              {Object.entries(t.topics).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      <label className={cn("flex flex-col", compact ? "gap-1" : "gap-1.5")}>
        <span className="font-label text-label-md text-light-on-surface">{t.title}</span>
        <input name="title" maxLength={120} type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={titlePlaceholder} className={input} />
      </label>

      <label className={cn("flex flex-col", compact ? "gap-1" : "gap-1.5")}>
        <span className="font-label text-label-md text-light-on-surface">{t.description}</span>
        <textarea name="description" maxLength={1500} rows={compact ? 3 : variant === "support" ? 5 : 4} required placeholder={descPlaceholder} className={input} />
      </label>

      <p className="text-sm">{t.privacy} <a href={site.lineUrl} className="underline">{t.privacyLink}</a></p>
      <div className={cn("flex items-center justify-between gap-4", compact ? "flex-col items-stretch" : "pt-1 flex-wrap")}>
        <span role="status" hidden={!notice} className="font-body text-body-sm text-light-primary">
          {notice}
        </span>
        <button
          type="submit" disabled={pending}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer",
            compact ? "w-full px-5 py-3" : "ml-auto px-6 py-3",
          )}
        >
          <Icon name="send" size={18} />
          <span className="font-label text-label-lg">{pending ? t.sending : t.submit}</span>
        </button>
      </div>
    </form>
  );
}
