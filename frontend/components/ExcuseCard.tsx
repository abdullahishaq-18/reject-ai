"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface Props {
  title: string;
  text: string;
}

const formatTitle = (value: string) =>
  value
    .replace(/_/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

export default function ExcuseCard({ title, text }: Props) {
  const [copied, setCopied] = useState(false);

  const copyText = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="rounded-3xl border border-zinc-800 bg-[#0f0f0f] p-6 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-zinc-500 hover:shadow-white/5 sm:p-8"
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          {formatTitle(title)}
        </h2>

        <button
          className="inline-flex w-fit items-center justify-center rounded-2xl border border-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-200 transition duration-300 hover:border-white hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white/40"
          onClick={copyText}
          type="button"
          aria-label={`Copy ${formatTitle(title)} excuse`}
        >
          {copied ? "Copied" : "📋 Copy"}
        </button>
      </div>

      <p className="text-base leading-7 text-zinc-300 sm:text-lg">
        {text}
      </p>
    </motion.article>
  );
}
