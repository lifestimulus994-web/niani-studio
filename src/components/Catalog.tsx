import { MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { PRODUCTS } from "../lib/products";
import { productOrderMessage, whatsappLink } from "../lib/contact";

export default function Catalog() {
  return (
    <section id="catalog" className="bg-bg px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold">
            კატალოგი
          </p>
          <h2 className="text-3xl font-semibold leading-[1.3] text-text sm:text-4xl">
            აირჩიეთ თქვენი ნაკრები
          </h2>
          <p className="mt-4 text-base text-text-muted sm:text-lg">
            დააჭირეთ „შეკვეთა WhatsApp-ზე" და მოგვწერეთ — ვუპასუხებთ
            ხელმისაწვდომობასა და მიწოდებაზე. ქვემოთ სტილის მაგალითებია, ჩვენი
            საკუთარი ნამუშევრების ფოტოები მალე დაემატება.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.1}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading={i < 3 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-text">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{p.material}</p>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-display text-lg font-semibold text-gold">
                      {p.price}₾
                    </span>
                    <a
                      href={whatsappLink(
                        productOrderMessage(p.name, p.price),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand cursor-pointer"
                    >
                      <MessageCircle size={16} strokeWidth={2} />
                      შეკვეთა
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
