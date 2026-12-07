import * as motion from 'framer-motion/client';
import SectionTitle from '@/components/ui/SectionTitle';
import Reveal from '@/components/ui/Reveal';
import FinalCTA from '@/components/common/FinalCTA';
import { VISION, MISSION, SMILE } from '@/constants/content';
import OurJourneyTimeline from './timeline/OurJourneyTimeline';

export default function StoryPage() {
  return (
    <>
      <section aria-labelledby="story-hero-title" className="relative isolate min-h-[560px] overflow-hidden bg-brand-cream pb-14 pt-28 sm:min-h-[620px] sm:pb-16 sm:pt-36">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_38%,rgba(255,190,45,0.2),transparent_42%)]" />
        {/* Hana's Khmer diamond backdrop. `space` repeats only whole tiles, so no diamond is ever sliced at an edge. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[96px] opacity-[0.28] sm:opacity-40 sm:[mask-image:linear-gradient(90deg,rgba(0,0,0,.65)_0%,rgba(0,0,0,.65)_40%,#000_65%)]"
          style={{ backgroundImage: "url('/images/story-journey-pattern.svg')", backgroundSize: '260px 260px', backgroundRepeat: 'space' }}
        />
        {/* Hana is a transparent cut-out, so the pattern shows continuously around her. */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 top-[96px] w-full bg-contain bg-right-bottom bg-no-repeat opacity-25 sm:w-[45%] sm:opacity-100 xl:w-[50%]"
          style={{ backgroundImage: "url('/images/story-hero-character-cutout.webp')" }}
        />
        {/* Fade the pattern and Hana into the page colour, so the hero flows into the next section with no hard edge. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-cream to-transparent sm:h-40" />
        <div className="container-x relative z-10 grid min-h-[420px] items-center lg:min-h-[490px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-2xl">
            {/* <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="chip bg-brand-yellow/80">Our story</motion.span> */}
            <motion.h1
              id="story-hero-title"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl whitespace-pre-line text-4xl font-bold leading-[1.02] tracking-[0.02em] text-brand-choc sm:text-5xl lg:text-6xl"
            >
              WE DON’T JUST SELL POTATOES.{'\n'}<span className="text-brand-red">WE DELIVER SMILES.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}
              className="mt-5 max-w-xl text-lg font-medium text-brand-choc/75"
            >
              Where WOW POTATO started, why it exists, and where it’s going.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-20">
        <div className="container-x">
          <div className="card relative mx-auto max-w-4xl overflow-hidden px-5 py-7 sm:px-10 sm:py-9 lg:max-w-6xl lg:px-16 lg:py-16">
            <div className="relative grid grid-cols-1 items-stretch gap-y-7 py-2 sm:grid-cols-2 sm:gap-x-8 lg:gap-x-12 xl:gap-x-24">
            <div aria-hidden="true" className="pointer-events-none absolute bottom-[10%] left-1/2 top-[10%] hidden w-3 -translate-x-1/2 lg:block">
              <span className="absolute left-0 top-0 h-full w-[2px] rounded-full bg-brand-choc/80" />
              <span className="absolute left-[5px] top-0 h-full w-px rounded-full bg-brand-choc/60" />
            </div>
            <Reveal>
              <article className="col-start-1 row-start-1 h-full px-1 sm:px-4">
                <h2 className="font-display text-3xl font-bold tracking-tight text-brand-red sm:text-5xl lg:text-7xl">Vision</h2>
                <div aria-hidden="true" className="mt-3 w-20 space-y-1 sm:mt-4 sm:w-32 lg:mt-6 lg:w-44">
                  <span className="block h-[2px] rounded-full bg-brand-red" />
                  <span className="block h-px rounded-full bg-brand-red/70" />
                </div>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-choc/75 sm:text-base lg:mt-8 lg:max-w-md lg:text-2xl lg:leading-relaxed">{VISION}</p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="col-start-1 row-start-2 h-full px-1 sm:col-start-2 sm:row-start-1 sm:px-4">
                <h2 className="font-display text-3xl font-bold tracking-tight text-brand-orange sm:text-5xl lg:text-7xl">Mission</h2>
                <div aria-hidden="true" className="mt-3 w-20 space-y-1 sm:mt-4 sm:w-32 lg:mt-6 lg:w-44">
                  <span className="block h-[2px] rounded-full bg-brand-orange" />
                  <span className="block h-px rounded-full bg-brand-orange/70" />
                </div>
                <p className="mt-4 font-display text-lg font-semibold sm:text-xl lg:mt-8 lg:text-3xl">Deliver smiles through…</p>
                <ul className="mt-2 grid gap-x-4 gap-y-1 lg:mt-5 lg:grid-cols-[auto_auto] lg:justify-start lg:gap-x-4 lg:gap-y-3 xl:gap-x-6">{MISSION.map((m) => <li key={m} className="flex items-start gap-2 text-xs leading-relaxed font-medium sm:text-sm lg:whitespace-nowrap lg:text-base xl:text-lg"><span aria-hidden="true" className="mt-1 text-brand-red">●</span>{m}</li>)}</ul>
              </article>
            </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-brand-soft/60">
        <div className="container-x">
          <SectionTitle eyebrow="Our values" title="SMILE" sub="Five values that guide how we serve, work and grow." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SMILE.map((s, i) => (
              <Reveal key={s.letter} delay={i * 0.08} className="h-full">
                <motion.div whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }} className="card h-full text-center">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-brand-red font-display text-5xl font-bold text-brand-tile shadow-pop">{s.letter}</div>
                  <h3 className="mt-5 text-lg font-bold">{s.title}</h3><p className="mt-2 text-sm text-brand-choc/70">{s.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OurJourneyTimeline />
      <FinalCTA />
    </>
  );
}
