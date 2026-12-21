import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Sparkles } from 'lucide-react';
import AvatarDisplay from '../avatar/AvatarDisplay';

const SAMPLE_MOMENTS = [
  {
    id: 'sm-1',
    name: 'Arjun Kumar',
    quote: 'Just discovered an amazing biriyani combo!',
    tag: 'Kongu Biriyani',
    seed: 'stu-1',
  },
  {
    id: 'sm-2',
    name: 'Priya S',
    quote: 'Anyone up for evening chai?',
    tag: 'Evening Chai Gang',
    seed: 'stu-2',
  },
  {
    id: 'sm-3',
    name: 'Karthik R',
    quote: "Friday pizza plan. Who's joining?",
    tag: 'Pizza Fridays',
    seed: 'stu-3',
  },
  {
    id: 'sm-4',
    name: 'Harini M',
    quote: 'Found my new favourite dosa spot!',
    tag: 'Ghee Roast Dosa',
    seed: 'stu-4',
  },
  {
    id: 'sm-5',
    name: 'Santhosh K',
    quote: 'Late-night coding needs good snacks.',
    tag: 'Late Night Snacks',
    seed: 'stu-5',
  },
  {
    id: 'sm-6',
    name: 'Meena R',
    quote: "Let's plan a group lunch!",
    tag: 'Group Lunch',
    seed: 'stu-6',
  },
];

export default function CampusSocialSection() {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
            <Sparkles className="h-3.5 w-3.5" /> Campus Social Moments
          </span>
          <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900 sm:text-3xl">
            Food Tastes Better Together.
          </h2>
        </div>
        <span className="rounded-full bg-orange-50 px-3 py-1 text-[11px] font-semibold text-stone-600 ring-1 ring-orange-100">
          Illustrative campus moments
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_MOMENTS.map((moment) => (
          <motion.div
            key={moment.id}
            whileHover={{ y: -3 }}
            className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs space-y-3"
          >
            <div className="flex items-center gap-3">
              <AvatarDisplay seed={moment.seed} name={moment.name} size={44} online />
              <div>
                <h3 className="text-sm font-bold text-stone-900">{moment.name}</h3>
                <span className="inline-block rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#E85517]">
                  {moment.tag}
                </span>
              </div>
            </div>
            <p className="text-sm font-medium text-stone-700 leading-relaxed">
              &ldquo;{moment.quote}&rdquo;
            </p>
            <div className="flex items-center justify-between pt-1 text-xs text-stone-500">
              <Link
                to="/app/communities"
                className="inline-flex items-center gap-1 font-bold text-[#E85517] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Join conversation
              </Link>
              <span>SECE Coimbatore</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
