"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface EventoLightboxProps {
  src: string;
  alt: string;
  compact?: boolean;
}

function LightboxOverlay({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const overlay = (
    <motion.div
      key="lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
      style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.2, delay: 0.15 }}
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Cerrar"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </motion.button>

      <motion.div
        key="lightbox-image"
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: 20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="rounded-2xl overflow-hidden shadow-2xl"
      >
        <Image
          src={src}
          alt={alt}
          width={1132}
          height={1600}
          // Proporción real del flyer: completo, sin recortar
          className="h-auto w-auto max-h-[88vh] max-w-full"
          sizes="(max-width: 640px) 90vw, 56rem"
          priority
        />
      </motion.div>
    </motion.div>
  );

  return createPortal(overlay, document.body);
}

export default function EventoLightbox({ src, alt, compact }: EventoLightboxProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      if (document.body.style.overflow === "hidden") {
        document.body.style.overflow = "";
      }
    };
  }, [open]);

  if (compact) {
    return (
      <>
        <button
          onClick={() => setOpen(true)}
          className="relative w-full h-full cursor-zoom-in group focus:outline-none"
          aria-label="Ampliar flyer del evento"
        >
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </button>
        {mounted && (
          <AnimatePresence>
            {open && <LightboxOverlay src={src} alt={alt} onClose={() => setOpen(false)} />}
          </AnimatePresence>
        )}
      </>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="glass-card p-3 sm:p-4 max-w-sm w-full cursor-zoom-in group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-[1.25rem]"
        style={{ boxShadow: "0 14px 40px -18px rgba(44,55,66,0.35), 0 0 0 1px var(--surface-border)" }}
        aria-label="Ampliar flyer del evento"
      >
        <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 90vw, 384px"
          />
        </div>
      </button>
      {mounted && (
        <AnimatePresence>
          {open && <LightboxOverlay src={src} alt={alt} onClose={() => setOpen(false)} />}
        </AnimatePresence>
      )}
    </>
  );
}
