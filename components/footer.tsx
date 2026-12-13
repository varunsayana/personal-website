import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { getProfile } from "@/lib/portfolio";

export default async function Footer() {
  const profile = await getProfile();
  const socials = [
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: "GitHub", href: profile.github, icon: Github },
    { label: "Email", href: profile.email, icon: Mail },
  ];

  return (
    <footer className="mt-auto w-full">
      <div className="mx-auto flex max-w-[42rem] flex-col items-center gap-8 px-5 pb-12 sm:flex-row-reverse sm:justify-between sm:px-6">
        <nav aria-label="Footer social links" className="flex gap-6">
          {socials.map(
            ({ label, href, icon: Icon }) =>
              href && (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Icon aria-hidden="true" className="size-5" />
                </a>
              ),
          )}
        </nav>
        {profile.bookingUrl && (
          <a
            className="text-sm text-muted-foreground hover:text-foreground"
            href={profile.bookingUrl}
          >
            Book a meeting
          </a>
        )}
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()}{" "}
          <Link className="transition-colors hover:text-foreground" href="/">
            Varun Sayana
          </Link>
        </p>
      </div>
    </footer>
  );
}
