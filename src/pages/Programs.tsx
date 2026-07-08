import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Clock, Signal } from "lucide-react";

export default function Programs() {
  const programs = [
    {
      title: "Hypertrophy Masterclass",
      desc: "Comprehensive muscle building program using progressive overload and optimal volume.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-1-c22e6eff-1783482787428.webp",
      duration: "12 Weeks",
      difficulty: "Advanced",
      category: "Strength",
      price: "$49.99"
    },
    {
      title: "Fat Loss Ignition",
      desc: "Metabolic conditioning combined with high-intensity interval training for maximum fat burn.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/gym-interior-6335956b-1783482787812.webp",
      duration: "8 Weeks",
      difficulty: "Intermediate",
      category: "Cardio",
      price: "$39.99"
    },
    {
      title: "Functional Foundation",
      desc: "Improve mobility, core strength, and overall functional movement patterns for daily life.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-2-cfa117b4-1783482789098.webp",
      duration: "6 Weeks",
      difficulty: "Beginner",
      category: "Functional",
      price: "$29.99"
    },
    {
      title: "Powerlifting Peak",
      desc: "Specific preparation for squat, bench, and deadlift maxes. High intensity, low volume.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/hero-banner-d8fdad9f-1783482787924.webp",
      duration: "10 Weeks",
      difficulty: "Expert",
      category: "Strength",
      price: "$59.99"
    },
    {
      title: "Zen Flow Yoga",
      desc: "Dynamic vinyasa flow designed to increase flexibility and reduce stress.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-2-cfa117b4-1783482789098.webp",
      duration: "4 Weeks",
      difficulty: "Beginner",
      category: "Wellness",
      price: "$24.99"
    },
    {
      title: "HIIT Blast",
      desc: "Quick 30-minute high intensity sessions for busy individuals looking for results.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-2-1a985c10-1783482788313.webp",
      duration: "6 Weeks",
      difficulty: "Intermediate",
      category: "Cardio",
      price: "$29.99"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter mb-2">WORKOUT PROGRAMS</h1>
          <p className="text-muted-foreground text-lg">Choose the path that leads to your goals.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Search programs..." className="pl-10" />
          </div>
          <Button variant="outline" size="icon"><Filter className="w-4 h-4" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {programs.map((program, i) => (
          <Card key={i} className="overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <div className="relative h-56 overflow-hidden">
              <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="bg-black/50 text-white border-none backdrop-blur-md">
                  {program.category}
                </Badge>
              </div>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-black italic group-hover:text-primary transition-colors">{program.title}</h3>
                <span className="text-xl font-black text-primary">{program.price}</span>
              </div>
              <p className="text-muted-foreground line-clamp-2">{program.desc}</p>
              
              <div className="flex items-center gap-6 text-sm font-bold text-zinc-500">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {program.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Signal className="w-4 h-4" />
                  {program.difficulty}
                </div>
              </div>

              <Button className="w-full font-bold group-hover:bg-primary" size="lg">VIEW DETAILS</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
