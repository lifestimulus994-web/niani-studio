import { motion } from "framer-motion";
import { whatsappLink } from "../lib/contact";
import { IMAGES } from "../lib/images";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-bg px-5"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{ backgroundImage: `url(${IMAGES.heroKing})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/60 to-bg" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center pt-16 text-center">
        <motion.img
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          src="/assets/logo.png"
          alt="Niani Studio"
          className="mb-6 w-56 mix-blend-screen sm:w-72"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold"
        >
          ხელნაკეთი ჭადრაკის ატელიე
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="text-4xl font-semibold leading-[1.25] text-text sm:text-5xl md:text-6xl"
        >
          ჭადრაკები, რომლებიც
          <br />
          <span className="text-brand">ხელოვნებაა</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          className="mt-6 max-w-xl text-base text-text-muted sm:text-lg"
        >
          ნიანი სტუდიო ქმნის განსხვავებული დიზაინის, ხელნაკეთ ჭადრაკის
          ნაკრებებს — თითოეული ცალკეული ნამუშევარია, არა მასობრივი წარმოება.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand cursor-pointer"
          >
            დაგვიკავშირდით WhatsApp-ზე
          </a>
          <a
            href="#catalog"
            className="rounded-full border border-hairline px-8 py-3.5 text-sm font-semibold text-text transition-colors hover:border-gold hover:text-gold cursor-pointer"
          >
            იხილეთ კატალოგი
          </a>
        </motion.div>
      </div>
    </section>
  );
}
