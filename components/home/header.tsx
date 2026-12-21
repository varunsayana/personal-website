"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { PortfolioProfile } from "@/lib/portfolio";
import { MapPin, Clock, Github, Linkedin, Mail, Download } from "lucide-react";

const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

function RevealText({ text }: { text: string }) {
  const characters = Array.from(segmenter.segment(text));
  const step = Math.min(28, 900 / Math.max(characters.length, 1));

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {characters.map(({ segment, index }, position) => (
          <span
            key={index}
            className="header-letter"
            style={{ animationDelay: `calc(var(--header-delay, 0ms) + ${position * step}ms)` }}
          >
            {segment}
          </span>
        ))}
      </span>
    </>
  );
}

export default function ProfileHeader({
  profile,
}: {
  profile: PortfolioProfile;
}) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [profile.timezone]);

  return (
    <header className="flex w-full min-w-0 flex-col-reverse items-start justify-between gap-y-4 gap-x-8 antialiased sm:flex-row sm:items-center">
      {/* Introduction */}
      <div className="flex min-w-0 flex-1 flex-col items-start text-left">
        {/* Location and time */}
        <div className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(0.8125rem,1.8vw,0.875rem)] leading-normal tracking-[-0.02em] text-muted-foreground">
          <span className="header-item flex items-center gap-[0.375em] whitespace-nowrap">
            <MapPin strokeWidth={1.75} className="size-[0.9375em] shrink-0" />
            <RevealText text={profile.location} />
          </span>

          <span className="header-item [--header-delay:100ms] flex items-center gap-[0.375em] whitespace-nowrap">
            <Clock strokeWidth={1.75} className="size-[0.9375em] shrink-0" />
            {time || "--:--"}
          </span>
        </div>

        {/* Heading */}
        <h1 className="[--header-delay:130ms] text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.04em] text-foreground">
          <RevealText text={profile.greeting} />
        </h1>

        {/* Professional description */}
        <p className="mt-2 [--header-delay:330ms] text-[clamp(0.875rem,2vw,1rem)] font-normal leading-normal tracking-[-0.02em] text-muted-foreground">
          <RevealText text={profile.description} />
        </p>

        {/* Social links */}
        <div className="mt-2 flex max-w-full flex-nowrap items-center gap-x-2 overflow-x-auto text-[clamp(0.75rem,2.3vw,0.9375rem)] sm:gap-x-3 leading-normal tracking-[-0.025em] text-muted-foreground">
          {/* Resume */}
          {profile.resume && (
            <a
              href={profile.resume}
              download="Varun_Sayana_Resume.pdf"
              className="site-link header-item [--header-delay:490ms] inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap"
            >
              <Download strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              <RevealText text="Résumé" />
            </a>
          )}

          {/* LinkedIn */}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="site-link header-item [--header-delay:590ms] inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap"
            >
              <Linkedin strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              <RevealText text="LinkedIn" />
            </a>
          )}

          {/* GitHub */}
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="site-link header-item [--header-delay:690ms] inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap"
            >
              <Github strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              <RevealText text="GitHub" />
            </a>
          )}

          {/* Email */}
          {profile.email && (
            <a
              href={profile.email}
              className="site-link header-item [--header-delay:790ms] inline-flex min-h-9 shrink-0 items-center gap-1 whitespace-nowrap"
            >
              <Mail strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              <RevealText text="Email" />
            </a>
          )}
        </div>
      </div>

      {/* Profile picture */}
      <div className="relative aspect-square w-20 sm:w-32 shrink-0 overflow-hidden rounded-full">
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          fill
          sizes="(min-width: 640px) 128px, 80px"
          preload
          className="object-cover object-center"
        />
      </div>
    </header>
  );
}
