"use client";

import { useEffect, useRef, useState } from "react";
import { FaRegCalendarTimes } from "react-icons/fa";
import styles from "./ClosureNotice.module.css";
import Link from "next/link";
import { AiFillMessage } from "react-icons/ai";

/* ---------- Edit these ---------- */
const MESSAGE = "BeeWell Infant Spa will be closed from 11 December 2026 to 4 January 2027.";
const SUB_MESSAGE = "We look forward to seeing you again in the new year. Happy holidays!";
const SUB_MESSAGE2 = "For enquiries about next year's classes, please send a message through the contact form and I'll respond as soon as possible.";
const SHOW_UNTIL = "2027-01-04"; // last day the notice shows (YYYY-MM-DD, South African time)
const STORAGE_KEY = "beewell-closure-2026";
/* -------------------------------- */

function todayInSA() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Johannesburg" });
}

export default function ClosureNotice() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    // Stop showing automatically once the closure is over
    if (todayInSA() > SHOW_UNTIL) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // storage can be blocked; just show the notice
    }
    if (!seen) setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    buttonRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  }

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={close}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="closure-title"
        onClick={(e) => e.stopPropagation()}
      >
        <span className={styles.icon} aria-hidden="true">
          <FaRegCalendarTimes />
        </span>
        <h2 id="closure-title" className={styles.title}>
          Holiday closure
        </h2>
        <p className={styles.text}>{MESSAGE}</p>
        <p className={styles.sub}>{SUB_MESSAGE}</p>
        <p className={styles.sub}>{SUB_MESSAGE2}</p>
       <div className={styles.actions}>
       <Link href="/contact" className={styles.button} onClick={close}>
       Contact Form
       </Link>
       </div>
      </div>
    </div>
  );
}