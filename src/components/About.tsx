import Reveal from "./Reveal";
import { IMAGES } from "../lib/images";

export default function About() {
  return (
    <section id="about" className="bg-bg-2 px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold">
            ჩვენ შესახებ
          </p>
          <h2 className="text-3xl font-semibold leading-[1.3] text-text sm:text-4xl">
            თითოეული ნაკრები —<br />ცალკე ისტორია
          </h2>
          <p className="mt-6 text-base leading-relaxed text-text-muted sm:text-lg">
            ნიანი სტუდიო აწარმოებს განსხვავებული, ხელნაკეთი დიზაინის ჭადრაკის
            ნაკრებებს. ვმუშაობთ პრემიუმ მასალებით — მინა, მარმარილო, ხე და
            ლითონი — და ვქმნით ისეთ ფორმებს, რომლებსაც მასობრივ წარმოებაში ვერ
            შეხვდებით.
          </p>
          <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
            თითოეული ნაკრები შეიძლება მორგდეს დამკვეთის სურვილზე — ფერზე,
            მასალაზე და დეტალებზე — რაც მას საჩუქრადაც და კოლექციის
            ნაწილადაც განსაკუთრებულს ხდის.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-hairline">
            <img
              src={IMAGES.reflectiveBoard}
              alt="ოქროსფერი და ვერცხლისფერი ჭადრაკის ფიგურები"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-hairline bg-bg px-6 py-4 shadow-xl sm:block">
            <p className="font-display text-2xl font-semibold text-brand">
              100%
            </p>
            <p className="text-xs text-text-muted">ხელნაკეთი დამზადება</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
