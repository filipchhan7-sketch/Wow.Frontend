import * as motion from 'framer-motion/client';
import PageHeader from '@/components/ui/PageHeader';
import SectionTitle from '@/components/ui/SectionTitle';
import Reveal from '@/components/ui/Reveal';
import EventBookingForm from '@/features/events/components/EventBookingForm';
import { EVENT_TYPES } from '@/constants/content';

export default function EventsPage() {
  return (
    // eyebrow="WOW POTATO events"
    <>
      <PageHeader title={'BRING THE\nWOW TO YOU'}/>
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="We do events" title="WHAT CAN WE CATER?" />
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3">
            {EVENT_TYPES.slice(0, 4).map((e, i) => (
              <Reveal key={e.title} delay={i * 0.06}>
                <motion.div whileHover={{ y: -8, rotate: -2 }} className="card text-center"><div className="text-5xl">{e.emoji}</div><h3 className="mt-3 text-lg font-bold">{e.title}</h3></motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-brand-yellow">
        <div className="container-x max-w-3xl">
          <SectionTitle eyebrow="Book us" title="BOOK WOW POTATO FOR YOUR EVENT" />
          <EventBookingForm />
        </div>
      </section>
    </>
  );
}
