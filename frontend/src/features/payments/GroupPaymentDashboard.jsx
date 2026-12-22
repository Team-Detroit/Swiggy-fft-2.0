import { CheckCircle2, Clock, Users } from 'lucide-react';

export default function GroupPaymentDashboard({
  order,
  contributions = [],
  currentUserId,
  onPayContribution,
  onSimulatePeerPay,
  paying,
}) {
  if (order.payment_mode !== 'split') return null;

  const totalAmount = Number(order.total || 0);
  const paidAmount = contributions
    .filter((c) => c.status === 'PAID')
    .reduce((sum, c) => sum + Number(c.amount || 0), 0);
  const outstanding = Math.max(0, totalAmount - paidAmount);

  return (
    <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[#FF6B2B]" />
          <h3 className="text-sm font-bold text-stone-900">Group Split Payment Dashboard</h3>
        </div>
        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#E85517]">
          Outstanding: ₹{outstanding}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#FFF8F0] p-3 text-xs">
        <div>
          <span className="text-stone-500 block">Total Order</span>
          <strong className="text-stone-900">₹{totalAmount}</strong>
        </div>
        <div>
          <span className="text-stone-500 block">Collected</span>
          <strong className="text-emerald-700">₹{paidAmount}</strong>
        </div>
        <div>
          <span className="text-stone-500 block">Participants</span>
          <strong className="text-stone-900">{order.participant_count}</strong>
        </div>
      </div>

      <div className="space-y-2">
        {contributions.map((c) => {
          const isMine = c.user_id === currentUserId;
          const isPaid = c.status === 'PAID';
          return (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-2xl border border-stone-100 bg-stone-50/70 px-3.5 py-2.5 text-xs"
            >
              <div>
                <p className="font-bold text-stone-900">
                  {c.participant_name} {isMine ? '(You)' : ''}
                </p>
                <p className="text-stone-500">Share: ₹{c.amount}</p>
              </div>
              {isPaid ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Paid
                </span>
              ) : isMine ? (
                <button
                  type="button"
                  disabled={paying}
                  onClick={() => onPayContribution(c.id)}
                  className="rounded-xl bg-[#FF6B2B] px-3.5 py-1.5 font-bold text-white hover:bg-[#E85517] disabled:opacity-50 cursor-pointer"
                >
                  Pay Share ₹{c.amount}
                </button>
              ) : order.simulated && onSimulatePeerPay ? (
                <button
                  type="button"
                  onClick={() => onSimulatePeerPay(c.id)}
                  className="rounded-xl bg-amber-100 px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-200 cursor-pointer"
                >
                  Simulate Peer Pay ₹{c.amount}
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 font-bold text-amber-700">
                  <Clock className="h-3.5 w-3.5" /> Pending
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
