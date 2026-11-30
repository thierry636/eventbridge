import { bookingEmbedUrl, CONTACT_EMAIL } from "@/lib/booking";

const STEPS = [
  { t: "Vous choisissez un créneau", d: "30 minutes en visio, directement dans l'agenda ci-contre." },
  { t: "Vous nous indiquez quelques sites", d: "Mairies, associations, salles, billetteries : en réservant ou par mail." },
  { t: "Nous vous montrons le résultat", d: "Une démonstration sur vos événements, avec les fiches obtenues." },
];

export function FreeTest() {
  return (
    <section id="test-gratuit" className="relative scroll-mt-16 overflow-hidden bg-ink py-20 text-white sm:scroll-mt-[72px] sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 40% at 80% 60%, rgba(76,67,201,0.35), transparent 70%)" }} />
      <div className="wrap relative grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <div data-reveal>
          <p className="kicker !text-iris-light">Test gratuit</p>
          <h2 className="h-section mt-3 max-w-[16ch] !text-white">Réservez 30 minutes. On vous montre ce qu&apos;on tire de vos sites.</h2>
          <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.65] text-white/60 sm:text-lg">
            Pas de démonstration générique : choisissez un créneau, nous testons Agendata sur
            vos propres sources. Gratuit et sans engagement.
          </p>
          <ol className="mt-10 border-t border-white/10 sm:mt-12">
            {STEPS.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2.75rem_1fr] border-b border-white/10 py-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-iris text-[13px] font-semibold text-white">{i + 1}</span>
                <div>
                  <p className="font-medium">{s.t}</p>
                  <p className="mt-1 text-[15px] text-white/55">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] text-white/55">
            Une question avant ?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div data-reveal className="overflow-hidden rounded-3xl bg-white shadow-float sm:rounded-2xl">
          <iframe
            title="Prendre rendez-vous pour la démonstration"
            src={bookingEmbedUrl()}
            className="h-[1000px] w-full sm:h-[700px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
