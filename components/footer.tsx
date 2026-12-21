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
      <div className="mx-auto max-w-[42rem] px-5 sm:px-6">
        <div className="flex flex-col items-center gap-4 border-t pt-5 pb-7 sm:flex-row-reverse sm:justify-between sm:pb-8">
          <nav aria-label="Footer social links" className="flex gap-6">
            {socials.map(
              ({ label, href, icon: Icon }) =>
                href && (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="site-link"
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </a>
                ),
            )}
          </nav>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()}{" "}
            <Link className="site-link" href="/">
              Varun Sayana
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
