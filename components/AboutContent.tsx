"use client";

import { motion } from "framer-motion";
import { Hammer, Users, Award, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import WoodPlaceholder from "./WoodPlaceholder";
import AnimatedStats from "./AnimatedStats";
import PlankDivider from "./PlankDivider";

const content = {
  sq: {
    eyebrow: "Rreth Floor Trend",
    title: "Ndërtuam kompaninë mbi dërrasa, jo mbi premtime",
    p1: "Floor Trend nisi si një ekip i vogël montimi në Tetovë në vitin 2011. Sot punojmë nga dy zyra — në Tetovë dhe Gostivar — dhe udhëtojmë në çdo qytet të Maqedonisë së Veriut për të furnizuar dhe montuar laminat me cilësi që qëndron.",
    p2: "Çdo projekt fillon me një pyetje të thjeshtë: si do të duket kjo dysheme pas pesë vitesh përdorimi ditor? Kjo qasje na ka bërë të zgjedhim me kujdes furnitorët, të investojmë në trajnimin e ekipit të montimit, dhe të mos nxitohemi kurrë me hapat përgatitorë.",
    p3: "Sot ekipi ynë përbëhet nga montues me përvojë mesatare mbi 8 vjet, secili i specializuar në lloje të ndryshme instalimi — nga apartamentet familjare deri te hapësirat komerciale me trafik të lartë.",
    values: [
      { icon: Hammer, title: "Punë e saktë", desc: "Çdo dërrasë kontrollohet para se të kyçet — asnjë kompromis me nivelin apo hapësirat e dilatimit." },
      { icon: Users, title: "Ekip i qëndrueshëm", desc: "Të njëjtët montues që trajnojmë ne, jo nënkontraktorë të ndryshuar nga projekti në projekt." },
      { icon: Award, title: "Standard i lartë", desc: "Punojmë vetëm me laminate të certifikuara, me garanci të qartë prodhuesi." },
      { icon: HeartHandshake, title: "Qasje personale", desc: "Çdo klient merr një kontakt të drejtpërdrejtë me ekipin, jo një call center anonim." },
    ],
  },
  en: {
    eyebrow: "About Floor Trend",
    title: "We built the company on boards, not on promises",
    p1: "Floor Trend started as a small installation crew in Tetovo in 2011. Today we work from two offices — in Tetovo and Gostivar — and travel to every city in North Macedonia to supply and install laminate flooring that holds up.",
    p2: "Every project starts with a simple question: what will this floor look like after five years of daily use? That approach has led us to choose suppliers carefully, invest in training our installation crew, and never rush the preparation steps.",
    p3: "Today our team is made up of installers with an average of 8+ years of experience, each specialized in different installation types — from family apartments to high-traffic commercial spaces.",
    values: [
      { icon: Hammer, title: "Precise work", desc: "Every board is checked before it's locked in — no compromise on level or expansion gaps." },
      { icon: Users, title: "A stable team", desc: "The same installers we train ourselves, not subcontractors that change from project to project." },
      { icon: Award, title: "A high standard", desc: "We work only with certified laminate, backed by a clear manufacturer warranty." },
      { icon: HeartHandshake, title: "A personal approach", desc: "Every client gets a direct line to the team, not an anonymous call center." },
    ],
  },
};

export default function AboutContent() {
  const { lang } = useLanguage();
  const c = content[lang];

  return (
    <>
      <section className="relative pt-40 pb-20">
        <div className="container-ft grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">{c.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-charcoal dark:text-cream md:text-5xl">
              {c.title}
            </h1>
            <p className="mt-6 text-charcoal/65 leading-relaxed dark:text-cream/65">{c.p1}</p>
            <p className="mt-4 text-charcoal/65 leading-relaxed dark:text-cream/65">{c.p2}</p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card"
          >
            <WoodPlaceholder tone="from-oak-dark to-charcoal" className="h-full w-full" label="Floor Trend installation team" />
          </motion.div>
        </div>
      </section>

      <PlankDivider tone="text-beige-light dark:text-white/5" />

      <section className="bg-beige-light/60 py-20 dark:bg-white/[0.02]">
        <div className="container-ft">
          <AnimatedStats />
        </div>
      </section>

      <section className="container-ft py-24">
        <p className="max-w-2xl text-charcoal/65 leading-relaxed dark:text-cream/65">{c.p3}</p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-lg text-charcoal dark:text-cream">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/60 dark:text-cream/60">{v.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
