import { motion, useReducedMotion } from 'framer-motion';

const FLOATING_ITEMS = [
  {
    id: 'burger',
    label: 'Smash Burger',
    emoji: '🍔',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=320&q=80',
    className: 'top-4 left-2 sm:left-6',
    delay: 0,
    rotate: -6,
  },
  {
    id: 'pizza',
    label: 'Wood-Fired Pizza',
    emoji: '🍕',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=320&q=80',
    className: 'top-0 right-2 sm:right-4',
    delay: 0.4,
    rotate: 7,
  },
  {
    id: 'fries',
    label: 'Peri-Peri Fries',
    emoji: '🍟',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=320&q=80',
    className: 'top-44 -left-2 sm:left-0',
    delay: 0.8,
    rotate: -8,
  },
  {
    id: 'coffee',
    label: 'Filter Coffee & Boba',
    emoji: '🧋',
    image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=320&q=80',
    className: 'bottom-12 right-0 sm:right-2',
    delay: 1.1,
    rotate: 5,
  },
  {
    id: 'dessert',
    label: 'Belgian Waffle',
    emoji: '🧇',
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=320&q=80',
    className: 'bottom-2 left-10 sm:left-16',
    delay: 1.4,
    rotate: -4,
  },
];

export default function FloatingFoodElements() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative h-[360px] sm:h-[430px] w-full select-none">
      {/* Center Highlight Card */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mx-auto mt-10 h-64 w-64 sm:h-76 sm:w-76 overflow-hidden rounded-[2.5rem] border-4 border-white bg-white shadow-2xl shadow-orange-900/15"
      >
        <img
          src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80"
          alt="Kongu-style Biriyani"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent p-4 text-white">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Coimbatore Campus Pick
          </p>
          <p className="text-sm font-extrabold">Kongu-Style Biriyani & Chai</p>
        </div>
      </motion.div>

      {/* Floating Food Cards */}
      {FLOATING_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  y: [0, -8, 0],
                  rotate: [item.rotate, item.rotate + 2, item.rotate],
                }
          }
          transition={{
            opacity: { duration: 0.5, delay: item.delay * 0.25 },
            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
            rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
          }}
          whileHover={{ scale: 1.06 }}
          className={`absolute ${item.className} z-10 flex items-center gap-2 rounded-2xl border border-orange-100 bg-white/95 p-1.5 pr-3 shadow-xl shadow-orange-950/10 backdrop-blur-xs`}
        >
          <img
            src={item.image}
            alt={item.label}
            loading="lazy"
            className="h-11 w-11 rounded-xl object-cover"
          />
          <div className="leading-tight">
            <span className="text-xs font-extrabold text-stone-900 block">{item.label}</span>
            <span className="text-[10px] font-semibold text-[#E85517]">{item.emoji} Trending</span>
          </div>
        </motion.div>
      ))}

      {/* Subtle Ambient Particles */}
      {!shouldReduceMotion && (
        <>
          <motion.span
            animate={{ y: [0, -10, 0], opacity: [0.45, 0.85, 0.45] }}
            transition={{ duration: 3.4, repeat: Infinity }}
            className="absolute top-16 left-1/2 h-3 w-3 rounded-full bg-[#FBBF24]"
          />
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4.1, repeat: Infinity }}
            className="absolute bottom-20 left-8 h-2.5 w-2.5 rounded-full bg-[#FF6B2B]"
          />
        </>
      )}
    </div>
  );
}
