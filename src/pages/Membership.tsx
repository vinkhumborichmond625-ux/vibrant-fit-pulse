import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Zap, Trophy, Crown } from "lucide-react";

export default function Membership() {
  const plans = [
    {
      name: "Starter",
      price: "0",
      icon: Zap,
      desc: "Perfect for those just starting their fitness journey.",
      features: [
        "Access to Basic Programs",
        "Limited Exercise Library",
        "Community Access",
        "Progress Tracking"
      ],
      color: "bg-zinc-100 dark:bg-zinc-800"
    },
    {
      name: "Elite",
      price: "29",
      icon: Trophy,
      desc: "Our most popular plan for serious results.",
      features: [
        "All Basic Features",
        "Full Exercise Library",
        "Advanced Programs",
        "Monthly Nutrition Guide",
        "Priority Support"
      ],
      featured: true,
      color: "bg-primary text-primary-foreground"
    },
    {
      name: "Pro Coach",
      price: "99",
      icon: Crown,
      desc: "Personalized coaching and maximum support.",
      features: [
        "All Elite Features",
        "1-on-1 Trainer Access",
        "Custom Nutrition Plan",
        "Form Review Videos",
        "VIP Community Lounge"
      ],
      color: "bg-zinc-100 dark:bg-zinc-800"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-20 space-y-4">
        <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter">CHOOSE YOUR PATH</h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
          No matter your goal, we have a plan designed to push you beyond your limits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, i) => (
          <Card 
            key={i} 
            className={`border-none shadow-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1 ${plan.featured ? 'md:scale-105 z-10 ring-2 ring-primary' : ''}`}
          >
            <div className={`p-8 text-center ${plan.color}`}>
              <plan.icon className={`w-12 h-12 mx-auto mb-6 ${plan.featured ? '' : 'text-primary'}`} />
              <h3 className="text-3xl font-black italic tracking-tight mb-2 uppercase">{plan.name}</h3>
              <div className="flex items-center justify-center gap-1">
                <span className="text-sm font-bold opacity-80">$</span>
                <span className="text-6xl font-black italic">{plan.price}</span>
                <span className="text-sm font-bold opacity-80">/mo</span>
              </div>
            </div>
            <CardContent className="p-8 flex-1 flex flex-col">
              <p className="text-center font-bold mb-8 opacity-80 leading-relaxed">{plan.desc}</p>
              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-5 h-5 ${plan.featured ? 'text-primary' : 'text-primary'}`} />
                    <span className="text-sm font-bold">{feature}</span>
                  </div>
                ))}
              </div>
              <Button 
                variant={plan.featured ? "default" : "outline"} 
                className={`w-full h-14 font-black italic text-lg tracking-wider ${plan.featured ? 'shadow-xl shadow-primary/20' : ''}`}
              >
                GET STARTED
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-24 text-center">
        <h2 className="text-3xl font-black italic mb-12">FREQUENTLY ASKED QUESTIONS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
          {[
            { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel your membership at any time with no hidden fees or contracts." },
            { q: "Do I need special equipment?", a: "Most programs offer bodyweight alternatives, but a basic gym setup is recommended for Elite plans." },
            { q: "Are the nutritional plans personalized?", a: "Our Pro Coach plan includes fully customized plans based on your specific metabolism and goals." },
            { q: "Is there a student discount available?", a: "Yes! Connect with us via the contact form with your student ID for 20% off any plan." }
          ].map((faq, i) => (
            <div key={i} className="space-y-2 p-6 rounded-xl bg-muted/50">
              <h4 className="font-black italic text-lg">{faq.q}</h4>
              <p className="text-muted-foreground font-medium text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
