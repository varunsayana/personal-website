"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { PortfolioProfile } from "@/lib/portfolio";
import { MapPin, Clock, Github, Linkedin, Mail, Download } from "lucide-react";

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
    <header className="flex w-full min-w-0 flex-col-reverse items-start justify-between gap-y-6 gap-x-[clamp(2rem,6vw,4rem)] py-[clamp(1.5rem,5vw,4rem)] antialiased sm:flex-row sm:items-center">
      {/* Introduction */}
      <div className="flex min-w-0 flex-1 flex-col items-start text-left">
        {/* Location and time */}
        <div className="mb-1 mx-1 flex flex-wrap items-center gap-3 text-[clamp(0.8125rem,1.8vw,0.875rem)] leading-normal tracking-[-0.02em] text-muted-foreground">
          <span className="flex items-center gap-[0.375em] whitespace-nowrap">
            <MapPin strokeWidth={1.75} className="size-[0.9375em] shrink-0" />
            {profile.location}
          </span>

          <span className="flex items-center gap-[0.375em] whitespace-nowrap">
            <Clock strokeWidth={1.75} className="size-[0.9375em] shrink-0" />
            {time || "--:--"}
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.04em] text-foreground">
          {profile.greeting}
        </h1>

        {/* Professional description */}
        <p className="mt-3 mx-1 text-[clamp(0.875rem,2vw,1rem)] font-normal leading-normal tracking-[-0.02em] text-muted-foreground">
          {profile.description}
        </p>

        {/* Social links */}
        <div className="mt-3 flex max-w-full flex-nowrap items-center gap-x-2 overflow-x-auto sm:gap-x-3 text-[clamp(0.8125rem,1.9vw,0.9375rem)] leading-normal tracking-[-0.025em] text-muted-foreground">
          {/* Resume */}
          {profile.resume && (
            <a
              href={profile.resume}
              download="Varun_Sayana_Resume.pdf"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors hover:text-foreground"
            >
              <Download strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              Résumé
            </a>
          )}

          {/* LinkedIn */}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors hover:text-foreground"
            >
              <Linkedin strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              LinkedIn
            </a>
          )}

          {/* GitHub */}
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors hover:text-foreground"
            >
              <Github strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              GitHub
            </a>
          )}

          {/* Email */}
          {profile.email && (
            <a
              href={profile.email}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors hover:text-foreground"
            >
              <Mail strokeWidth={1.75} className="size-[1.1em] shrink-0" />
              Email
            </a>
          )}
        </div>
      </div>

      {/* Profile picture */}
      <div className="relative aspect-square w-[clamp(5rem,20vw,9.5rem)] shrink-0 overflow-hidden rounded-full">
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          fill
          sizes="(max-width: 600px) 120px, (max-width: 760px) 20vw, 152px"
          preload
          className="object-cover object-center"
        />
      </div>
    </header>
  );
}
