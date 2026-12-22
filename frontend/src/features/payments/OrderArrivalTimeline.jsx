import { useEffect, useState } from 'react';
import { CheckCircle2, ChefHat, Clock, MapPin, Navigation } from 'lucide-react';

const TIMELINE_STEPS = [
  {
    id: 'confirmed',
    title: 'Order Confirmed',
    subtitle: 'Payment received & order sent to restaurant',
    etaLabel: 'Just now',
    icon: CheckCircle2,
  },
  {
    id: 'preparing',
    title: 'Being Freshly Prepared',
    subtitle: 'Kitchen is packing your items hot & fresh',
    etaLabel: '~5–10 mins',
    icon: ChefHat,
  },
  {
    id: 'on_the_way',
    title: 'On the Way to Campus',
    subtitle: 'Delivery partner is heading towards your campus gate',
    etaLabel: '~12–18 mins',
    icon: Navigation,
  },
  {
    id: 'arriving',
    title: 'Arriving at Drop Point',
    subtitle: 'Almost at your hostel / campus pickup spot',
    etaLabel: '~20 mins',
    icon: MapPin,
  },
];

export default function OrderArrivalTimeline({ orderReference, confirmedAt }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Smoothly advance the live timeline for visual feedback
    const t1 = setTimeout(() => setActiveStep((prev) => Math.max(prev, 1)), 2500);
    const t2 = setTimeout(() => setActiveStep((prev) => Math.max(prev, 2)), 9000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [orderReference]);

  const etaMinutes = activeStep >= 2 ? '8–12 mins' : activeStep === 1 ? '15–20 mins' : '18–25 mins';
  const confirmedTime = confirmedAt
    ? new Date(confirmedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="rounded-3xl border border-orange-200 bg-white p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
            Order Confirmed · {orderReference}
          </p>
          <h3 className="font-['Fraunces'] text-xl font-bold text-stone-900">
            Estimated Arrival Timeline
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FFF1E0] px-3.5 py-2 text-xs font-extrabold text-[#E85517]">
          <Clock className="h-4 w-4" />
          <span>ETA: {etaMinutes}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-orange-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FF6B2B] to-emerald-500 transition-all duration-700"
          style={{ width: `${((activeStep + 1) / TIMELINE_STEPS.length) * 100}%` }}
        />
      </div>

      {/* Vertical steps */}
      <div className="space-y-4 pt-1">
        {TIMELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx < activeStep;
          const isCurrent = idx === activeStep;

          return (
            <div key={step.id} className="flex items-start gap-3.5">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                  isCompleted
                    ? 'bg-emerald-100 text-emerald-700'
                    : isCurrent
                    ? 'bg-[#FF6B2B] text-white shadow-md shadow-orange-500/25'
                    : 'bg-stone-100 text-stone-400'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`text-sm font-bold ${
                      isCompleted || isCurrent ? 'text-stone-900' : 'text-stone-400'
                    }`}
                  >
                    {step.title}
                  </p>
                  <span
                    className={`text-[11px] font-bold ${
                      isCompleted
                        ? 'text-emerald-600'
                        : isCurrent
                        ? 'text-[#E85517]'
                        : 'text-stone-400'
                    }`}
                  >
                    {idx === 0 ? confirmedTime : step.etaLabel}
                  </span>
                </div>
                <p
                  className={`text-xs ${
                    isCompleted || isCurrent ? 'text-stone-600' : 'text-stone-400'
                  }`}
                >
                  {step.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
