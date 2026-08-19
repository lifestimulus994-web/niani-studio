import { MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { PHONE_DISPLAY, whatsappLink } from "../lib/contact";

export default function Contact() {
  return (
    <section id="contact" className="bg-bg px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold">
            კონტაქტი
          </p>
          <h2 className="text-3xl font-semibold leading-[1.3] text-text sm:text-4xl">
            მოგვწერეთ, ვისაუბროთ თქვენს ნაკრებზე
          </h2>
          <p className="mt-4 text-base text-text-muted sm:text-lg">
            კითხვისთვის ან ინდივიდუალური შეკვეთისთვის — მოგვწერეთ WhatsApp-ზე
            ან დაგვირეკეთ პირდაპირ.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand cursor-pointer sm:w-auto"
            >
              <MessageCircle size={18} strokeWidth={2} />
              WhatsApp-ზე მიწერა
            </a>
            <a
              href="tel:+995577545801"
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-hairline px-8 py-3.5 text-sm font-semibold text-text transition-colors hover:border-gold hover:text-gold cursor-pointer sm:w-auto"
            >
              <Phone size={18} strokeWidth={2} />
              <span className="whitespace-nowrap">{PHONE_DISPLAY}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
