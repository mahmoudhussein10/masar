import { ShieldCheck, Clock, Map, MessageCircle } from "lucide-react";

export default function TrustBar() {
  const cards = [
    { icon: ShieldCheck, title: "سائقون محترفون" },
    { icon: Clock, title: "التزام كامل بالمواعيد" },
    { icon: Map, title: "خطوط سير منظمة" },
    { icon: MessageCircle, title: "دعم عبر واتساب" },
  ];

  return (
    <section className="relative z-20 -mt-16 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-white dark:bg-slate-900 rounded-[2rem] p-6 shadow-xl border border-slate-100 dark:border-slate-800">
          {cards.map((card, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center text-center space-y-3 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
              <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 border-2 border-secondary flex items-center justify-center text-primary dark:text-white group-hover:scale-110 transition-transform">
                <card.icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">{card.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
