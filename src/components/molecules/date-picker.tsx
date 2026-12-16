"use client";

import { useState } from "react";
import { th } from "date-fns/locale";
import { CalendarIcon, ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// Values cross the component boundary as "YYYY-MM-DD" (what the form/server use); Date is local-midnight.
const toDate = (s: string) => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8));
const toStr = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const buddhist = (d: Date, month: "long" | "short") => `${d.toLocaleDateString("th-TH", { month })} ${d.getFullYear() + 543}`;

export const thaiDate = (s: string) => {
  const d = toDate(s);
  return `${d.toLocaleDateString("th-TH", { weekday: "short" })} ${d.getDate()} ${buddhist(d, "long")}`;
};

interface Props {
  value: string;
  onChange: (v: string) => void;
  min: string;
  max: string;
}

export function DatePicker({ value, onChange, min, max }: Props) {
  const [open, setOpen] = useState(false);
  const selected = value ? toDate(value) : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            data-empty={!value}
            className="h-11 w-full justify-between px-3.5 text-left font-body text-body-md font-normal data-[empty=true]:text-muted-foreground"
          />
        }
      >
        <span className="flex items-center gap-2">
          <CalendarIcon className="size-4" />
          {value ? thaiDate(value) : "เลือกวันที่นัดชม"}
        </span>
        <ChevronDownIcon className="size-4" />
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          locale={th}
          selected={selected}
          defaultMonth={selected ?? toDate(min)}
          disabled={{ before: toDate(min), after: toDate(max) }}
          formatters={{ formatCaption: (d) => buddhist(d, "long") }}
          onSelect={(d) => {
            if (!d) return; // clicking the selected day again must not clear the date
            onChange(toStr(d));
            setOpen(false);
          }}
          className="[--cell-size:--spacing(10)]"
        />
      </PopoverContent>
    </Popover>
  );
}
