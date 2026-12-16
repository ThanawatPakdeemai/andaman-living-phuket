"use client";

import { useState } from "react";
import { Icon } from "@/components/atoms/icon";
import { useListingStore } from "@/stores/listing-store";
import { cn } from "@/lib/utils";

const field =
  "w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary";

const topics = ["สอบถามโครงการ / นัดชม", "ฝากขาย / ปล่อยเช่า", "ปรึกษาสินเชื่อบ้าน", "แจ้งปัญหาการใช้งาน"];

interface Props {
  /** "home" = Email/Title/Description, "support" = adds topic select, "compact" = sidebar on detail page */
  variant: "home" | "support" | "compact";
  defaultTitle?: string;
  titlePlaceholder: string;
  descPlaceholder: string;
  success: string;
}

export function ContactForm({ variant, defaultTitle = "", titlePlaceholder, descPlaceholder, success }: Props) {
  const compact = variant === "compact";
  const prefill = useListingStore((s) => s.contactTitle);
  const [title, setTitle] = useState(defaultTitle);
  const [sent, setSent] = useState(false);
  const input = compact ? field.replace("py-2.5", "py-2") : field;

  // "ฝากขาย / ปล่อยเช่า" in the search card pre-fills the subject here (adjust state during render, not in an effect).
  const [seen, setSeen] = useState(prefill);
  if (prefill !== seen) {
    setSeen(prefill);
    if (prefill) setTitle(prefill);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // No backend in the mockups: confirm and clear, same as the design.
        setSent(true);
        e.currentTarget.reset();
        setTitle(defaultTitle);
      }}
      className={cn("flex flex-col", compact ? "gap-3" : "gap-4")}
    >
      <div className={cn(variant === "support" && "grid grid-cols-1 sm:grid-cols-2 gap-4")}>
        <label className={cn("flex flex-col", compact ? "gap-1" : "gap-1.5")}>
          <span className="font-label text-label-md text-light-on-surface">Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="name@example.com" className={input} />
        </label>
        {variant === "support" && (
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">ประเภทการติดต่อ</span>
            <select name="topic" className={field}>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      <label className={cn("flex flex-col", compact ? "gap-1" : "gap-1.5")}>
        <span className="font-label text-label-md text-light-on-surface">Title</span>
        <input name="title" type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={titlePlaceholder} className={input} />
      </label>

      <label className={cn("flex flex-col", compact ? "gap-1" : "gap-1.5")}>
        <span className="font-label text-label-md text-light-on-surface">Description</span>
        <textarea name="description" rows={compact ? 3 : variant === "support" ? 5 : 4} required placeholder={descPlaceholder} className={input} />
      </label>

      <div className={cn("flex items-center justify-between gap-4", compact ? "flex-col items-stretch" : "pt-1 flex-wrap")}>
        <span role="status" hidden={!sent} className="font-body text-body-sm text-light-primary">
          {success}
        </span>
        <button
          type="submit"
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer",
            compact ? "w-full px-5 py-3" : "ml-auto px-6 py-3",
          )}
        >
          <Icon name="send" size={18} />
          <span className="font-label text-label-lg">Submit</span>
        </button>
      </div>
    </form>
  );
}
