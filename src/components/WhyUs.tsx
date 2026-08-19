import { Gem, Hammer, Sparkles, Gift } from "lucide-react";
import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: Hammer,
    title: "ხელნაკეთი დამზადება",
    desc: "ყოველი ნაკრები იქმნება ხელით, დეტალებზე ორიენტირებით — არა კონვეიერზე.",
  },
  {
    icon: Gem,
    title: "პრემიუმ მასალები",
    desc: "მინა, მარმარილო, ხე და ლითონი — მასალა შეირჩევა დიზაინის მიხედვით.",
  },
  {
    icon: Sparkles,
    title: "უნიკალური დიზაინი",
    desc: "თითოეული სერია განსხვავებულია — ორი ერთნაირი ნაკრები არ არსებობს.",
  },
  {
    icon: Gift,
    title: "იდეალური საჩუქარი",
    desc: "ინდივიდუალურად მორგებადი — სახელით, ფერით ან მასალით.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-bg-2 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold">
            რატომ ჩვენ
          </p>
          <h2 className="text-3xl font-semibold leading-[1.3] text-text sm:text-4xl">
            რატომ ირჩევენ ნიანი სტუდიოს
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-hairline bg-surface p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-brand/15">
                  <Icon size={22} className="text-brand" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-semibold text-text">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
