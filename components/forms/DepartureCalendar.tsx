"use client";

import React, {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useId,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";

import "react-day-picker/dist/style.css";

interface DepartureCalendarProps {
  isDark?: boolean;
}

const DepartureCalendar = ({ isDark = false }: DepartureCalendarProps) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Date | undefined>(new Date());
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const instanceId = useId();

  const toggleOpen = () => {
    const nextState = !open;
    setOpen(nextState);
    if (nextState && typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("form-popover-open", { detail: { id: instanceId } })
      );
    }
  };

  // Popup ki position input ke hisaab se nikalo (screen se bahar na jaye)
  const updatePosition = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const popupW = popupRef.current?.offsetWidth ?? 720;
    const popupH = popupRef.current?.offsetHeight ?? 420;
    const margin = 8;

    let left = rect.left + rect.width / 2 - popupW / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - popupW - margin));

    let top = rect.bottom + 16;
    // Neeche jagah kam ho aur upar zyada ho to upar kholo
    if (top + popupH > window.innerHeight && rect.top > popupH + 16) {
      top = rect.top - popupH - 16;
    }
    setPos({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideInput = containerRef.current?.contains(target);
      const insidePopup = popupRef.current?.contains(target);
      if (!insideInput && !insidePopup) setOpen(false);
    };

    const handleOtherPopoverOpen = (e: Event) => {
      const customEvt = e as CustomEvent;
      if (customEvt.detail?.id !== instanceId) setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("form-popover-open", handleOtherPopoverOpen);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("form-popover-open", handleOtherPopoverOpen);
    };
  }, [instanceId]);

  return (
    <div ref={containerRef} className="lg:col-span-2 relative">
      <div onClick={toggleOpen} className="cursor-pointer">
        <h2 className={`text-3xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
          {selected ? format(selected, "dd") : "--"}
        </h2>

        <p className={isDark ? "text-gray-300" : "text-gray-600"}>
          {selected ? format(selected, "MMM yyyy, EEEE") : "Select Date"}
        </p>
      </div>

      {/* Calendar Popup: body mein render hota hai, isliye sabse upar aayega */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popupRef}
            style={{ position: "fixed", top: pos.top, left: pos.left }}
            className={`
              z-[99999]
              max-w-[calc(100vw-16px)]
              overflow-x-auto
              shadow-2xl
              rounded-3xl
              p-4 sm:p-6
              ${isDark
                ? "bg-slate-900/95 backdrop-blur-2xl border border-white/10 text-white"
                : "bg-white border border-gray-100 text-gray-900"
              }
            `}
          >
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={(date) => {
                setSelected(date);
                setOpen(false);
              }}
              numberOfMonths={2}
              pagedNavigation
              disabled={{ before: new Date() }}
              classNames={{
                months: "flex gap-5",
                month: "space-y-4",
                month_caption: `flex justify-center font-bold text-lg ${isDark ? "text-white" : "text-gray-900"}`,
                weekdays: "flex justify-between",
                weekday: "w-10 text-center text-sm text-gray-400",
                week: "flex gap-2",
                day: `w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition ${isDark
                  ? "hover:bg-white/10 text-gray-200"
                  : "hover:bg-gray-200 text-gray-800"
                  }`,
                selected: isDark
                  ? "bg-white text-black font-extrabold hover:bg-gray-100 shadow-md"
                  : "bg-black text-white hover:bg-neutral-800",
                today: isDark
                  ? "border border-white text-white rounded-full"
                  : "border border-black rounded-full",
              }}
              components={{
                Chevron: (props) =>
                  props.orientation === "left" ? (
                    <ChevronLeft size={18} className={isDark ? "text-white" : "text-gray-700"} />
                  ) : (
                    <ChevronRight size={18} className={isDark ? "text-white" : "text-gray-700"} />
                  ),
              }}
            />

            <div className={`mt-5 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              Showing our lowest prices
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default DepartureCalendar;