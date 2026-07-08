import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Play, Star, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/hero-banner-d8fdad9f-1783482787924.webp" 
            alt="Fitness Hero"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white space-y-6">
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none animate-in fade-in slide-in-from-bottom-8 duration-700">
            UNLEASH <br /> YOUR <span className="text-primary">LIMITLESS</span> <br /> POTENTIAL
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl text-zinc-300 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Premium workout programs, expert coaching, and a community that pushes you to be your best self every single day.
          </p>
          <div className="flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Link to="/membership"><Button size="lg" className="h-14 px-8 text-lg font-bold">
              START YOUR JOURNEY <ArrowRight className="ml-2" />
            </Button></Link>
            <Link to="/programs"><Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20">
              EXPLORE PROGRAMS
            </Button></Link>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black italic tracking-tighter mb-4">ELITE PROGRAMS</h2>
            <p className="text-muted-foreground">Expertly crafted plans for every fitness goal.</p>
          </div>
          <Link to="/programs" className="text-primary font-bold hover:underline flex items-center gap-1">
            VIEW ALL <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Hypertrophy Masterclass",
              desc: "Build serious muscle mass with science-backed principles.",
              image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-1-c22e6eff-1783482787428.webp",
              level: "Advanced",
              duration: "12 Weeks"
            },
            {
              title: "Fat Loss Ignition",
              desc: "High-intensity metabolic conditioning to burn fat fast.",
              image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/gym-interior-6335956b-1783482787812.webp",
              level: "Intermediate",
              duration: "8 Weeks"
            },
            {
              title: "Zen Flow Yoga",
              desc: "Master flexibility and mental clarity with expert flow.",
              image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-2-cfa117b4-1783482789098.webp",
              level: "Beginner",
              duration: "4 Weeks"
            }
          ].map((program, i) => (
            <Card key={i} className="overflow-hidden border-none shadow-xl hover:scale-[1.02] transition-transform cursor-pointer group">
              <div className="relative h-64">
                <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded">
                  {program.level}
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-black italic">{program.title}</h3>
                <p className="text-muted-foreground">{program.desc}</p>
                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="text-sm font-bold">{program.duration}</span>
                  <Button variant="ghost" size="sm" className="font-bold p-0 hover:bg-transparent hover:text-primary">
                    LEARN MORE <ArrowRight className="ml-1 w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust/Stats */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <p className="text-5xl font-black italic">50K+</p>
            <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Active Members</p>
          </div>
          <div className="space-y-2">
            <p className="text-5xl font-black italic">200+</p>
            <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Expert Coaches</p>
          </div>
          <div className="space-y-2">
            <p className="text-5xl font-black italic">1000+</p>
            <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Workouts</p>
          </div>
          <div className="space-y-2">
            <p className="text-5xl font-black italic">98%</p>
            <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Success Rate</p>
          </div>
        </div>
      </section>

      {/* Trainers Teaser */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter leading-none">
              TRAIN WITH THE <span className="text-primary">BEST</span> IN THE WORLD
            </h2>
            <p className="text-xl text-muted-foreground">
              Our trainers are elite athletes, nutritionists, and world-class coaches dedicated to your success.
            </p>
            <div className="space-y-4">
              {[
                "Personalized 1-on-1 Coaching",
                "Custom Nutrition Planning",
                "Weekly Form Reviews",
                "24/7 Priority Support"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-primary w-6 h-6" />
                  <span className="font-bold">{text}</span>
                </div>
              ))}
            </div>
            <Link to="/trainers"><Button size="lg" className="h-14 px-8 font-bold">MEET OUR TRAINERS</Button></Link>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-1-71da658f-1783482787336.webp" 
                alt="Trainer 1" 
                className="rounded-lg shadow-2xl aspect-[3/4] object-cover"
              />
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-2-1a985c10-1783482788313.webp" 
                alt="Trainer 2" 
                className="rounded-lg shadow-2xl aspect-[3/4] object-cover mt-12"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted py-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center mb-12">
          <h2 className="text-4xl font-black italic tracking-tighter mb-4">MEMBER SUCCESS</h2>
          <p className="text-muted-foreground">Real stories from real people in our community.</p>
        </div>
        <div className="flex animate-marquee gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="min-w-[400px] border-none shadow-lg p-6">
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-lg italic mb-6">
                "Vitality completely changed my life. I've lost 30lbs and gained more confidence than I ever thought possible. The community is unmatched!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-200" />
                <div>
                  <p className="font-bold">Alex Johnson</p>
                  <p className="text-sm text-muted-foreground">Member since 2023</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
