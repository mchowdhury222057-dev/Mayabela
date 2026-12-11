"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useRef, type ReactNode, type RefObject } from "react";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface DialogShellProps {
  onClose: () => void;
  labelledBy: string;
  describedBy?: string;
  children: ReactNode;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

export function CloseButton({
  onClick,
  label,
  className,
  tone = "dark",
}: {
  onClick: () => void;
  label: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300",
        tone === "dark"
          ? "border-line text-forest hover:border-forest/50 hover:bg-forest/5"
          : "border-ivory/30 bg-tealeaf/30 text-ivory backdrop-blur hover:bg-tealeaf/60",
        className,
      )}
    >
      <X className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
    </button>
  );
}

/* ───────────────────────── Modal ───────────────────────── */

interface ModalProps extends DialogShellProps {
  open: boolean;
  size?: "md" | "lg" | "xl";
  className?: string;
}

const modalSizes = { md: "sm:max-w-xl", lg: "sm:max-w-3xl", xl: "sm:max-w-5xl" };

export function Modal({ open, ...props }: ModalProps) {
  return <AnimatePresence>{open && <ModalPanel {...props} />}</AnimatePresence>;
}

function ModalPanel({
  onClose,
  labelledBy,
  describedBy,
  children,
  initialFocusRef,
  size = "lg",
  className,
}: Omit<ModalProps, "open">) {
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(true);
  useFocusTrap(panelRef, onClose, initialFocusRef);

  return (
    <div className="fixed inset-0 z-[70]">
      <motion.div
        className="absolute inset-0 bg-tealeaf/65 backdrop-blur-[3px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 flex items-end justify-center overflow-y-auto sm:items-center sm:p-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          tabIndex={-1}
          className={cn(
            "relative max-h-[94dvh] w-full overflow-y-auto overscroll-contain bg-ivory shadow-[0_30px_80px_-30px_rgb(19_38_31/0.55)] outline-none sm:max-h-[90dvh] sm:rounded-[3px]",
            "rounded-t-[14px]",
            modalSizes[size],
            className,
          )}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────────── Drawer ───────────────────────── */

interface DrawerProps extends DialogShellProps {
  open: boolean;
  side?: "right" | "top";
  className?: string;
}

export function Drawer({ open, ...props }: DrawerProps) {
  return <AnimatePresence>{open && <DrawerPanel {...props} />}</AnimatePresence>;
}

function DrawerPanel({
  onClose,
  labelledBy,
  describedBy,
  children,
  initialFocusRef,
  side = "right",
  className,
}: Omit<DrawerProps, "open">) {
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(true);
  useFocusTrap(panelRef, onClose, initialFocusRef);

  const motionProps =
    side === "right"
      ? { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } }
      : { initial: { y: "-100%" }, animate: { y: 0 }, exit: { y: "-100%" } };

  return (
    <div className="fixed inset-0 z-[60]">
      <motion.div
        className="absolute inset-0 bg-tealeaf/60 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={cn(
          "absolute flex flex-col bg-ivory outline-none",
          side === "right"
            ? "inset-y-0 right-0 w-full max-w-[min(100vw,30rem)] border-l border-line shadow-[-30px_0_80px_-40px_rgb(19_38_31/0.5)]"
            : "inset-x-0 top-0 max-h-[100dvh]",
          className,
        )}
        transition={{ duration: 0.6, ease: EASE }}
        {...motionProps}
      >
        {children}
      </motion.div>
    </div>
  );
}
