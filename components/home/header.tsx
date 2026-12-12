"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MapPin, Clock, Github, Linkedin, Mail, Download } from "lucide-react";

export default function ProfileHeader() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            setTime(
                new Intl.DateTimeFormat("en-US", {
                    timeZone: "America/New_York",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                }).format(new Date())
            );
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header className="flex w-full min-w-0 flex-col-reverse items-start justify-between gap-y-6 gap-x-[clamp(3rem,12vw,10rem)] py-[clamp(1.5rem,5vw,4rem)] antialiased sm:flex-row sm:items-center">

            {/* Introduction */}
            <div className="flex min-w-0 flex-1 flex-col items-start text-left">

                {/* Location and time */}
                <div className="mb-1 mx-1 flex flex-wrap items-center gap-3 text-[clamp(0.8125rem,1.8vw,0.875rem)] leading-normal tracking-[-0.02em] text-muted-foreground">
                    <span className="flex items-center gap-[0.375em] whitespace-nowrap">
                        <MapPin
                            strokeWidth={1.75}
                            className="size-[0.9375em] shrink-0"
                        />
                        Atlanta, Georgia 🍑
                    </span>

                    <span className="flex items-center gap-[0.375em] whitespace-nowrap">
                        <Clock
                            strokeWidth={1.75}
                            className="size-[0.9375em] shrink-0"
                        />
                        {time || "--:--"}
                    </span>
                </div>

                {/* Heading */}
                <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.04em] text-foreground">
                    Hey, I&apos;m Varun 👋
                </h1>

                {/* Professional description */}
                <p className="mt-3 mx-1 text-[clamp(0.875rem,2vw,1rem)] font-normal leading-normal tracking-[-0.02em] text-muted-foreground">
                    ECE @ UGA 🐶<span className="mx-1 opacity-50">·</span>Satellites 🛰️<span className="mx-1 opacity-50">·</span>AI/ML 🤖
                </p>

                {/* Social links */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[clamp(0.8125rem,1.9vw,0.9375rem)] leading-normal tracking-[-0.025em] text-muted-foreground">

                    {/* Resume */}
                    <a
                        href="/resume.pdf"
                        download="Varun_Sayana_Resume.pdf"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-foreground"
                    >
                        <Download
                            strokeWidth={1.75}
                            className="size-[1.1em] shrink-0"
                        />
                        Résumé
                    </a>

                    {/* LinkedIn */}
                    <a
                        href="https://linkedin.com/in/varunsayana"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-foreground"
                    >
                        <Linkedin
                            strokeWidth={1.75}
                            className="size-[1.1em] shrink-0"
                        />
                        LinkedIn
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/varunsayana"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-foreground"
                    >
                        <Github
                            strokeWidth={1.75}
                            className="size-[1.1em] shrink-0"
                        />
                        GitHub
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:contact@varunsayana.com"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-foreground"
                    >
                        <Mail
                            strokeWidth={1.75}
                            className="size-[1.1em] shrink-0"
                        />
                        Email
                    </a>
                </div>
            </div>

            {/* Profile picture */}
            <div className="relative aspect-square w-[clamp(5rem,20vw,9.5rem)] shrink-0 overflow-hidden rounded-full">
                <Image
                    src="/profile.jpg"
                    alt="Varun Sayana"
                    fill
                    sizes="(max-width: 600px) 120px, (max-width: 760px) 20vw, 152px"
                    priority
                    className="object-cover object-center"
                />
            </div>

        </header>
    );
}