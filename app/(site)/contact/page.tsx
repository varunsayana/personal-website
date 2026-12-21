import RevealText from "@/components/ui/reveal-text";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contact/contact-form";
import { getProfile } from "@/lib/portfolio";

export const metadata = { title: "Contact · Varun Sayana" };

export default async function ContactPage() {
  const { bookingUrl, email } = await getProfile();

  return (
    <main className="mx-auto flex w-full max-w-[42rem] flex-col gap-8 px-5 pt-6 pb-10 sm:gap-10 sm:px-6 sm:pt-9 sm:pb-12">
      <section aria-labelledby="contact-heading" className="flex flex-col gap-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h1 id="contact-heading" className="text-3xl"><RevealText text="Contact" /></h1>
          {bookingUrl && (
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="site-link inline-flex items-center gap-1.5 text-sm whitespace-nowrap">
              Book a meeting <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
        </div>
        {email && <ContactForm email={email} />}
      </section>
    </main>
  );
}
