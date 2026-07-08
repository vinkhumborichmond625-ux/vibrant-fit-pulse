import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Instagram, Twitter, Linkedin, Star, Calendar } from "lucide-react";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";

export default function Trainers() {
  const trainers = [
    {
      name: "Marcus Vane",
      specialty: "Bodybuilding & Hypertrophy",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-1-71da658f-1783482787336.webp",
      bio: "10+ years experience in competitive bodybuilding. Specializing in science-based hypertrophy and contest prep.",
      rating: 4.9,
      clients: "200+",
      tags: ["Strength", "Bodybuilding", "Contest Prep"]
    },
    {
      name: "Sarah Chen",
      specialty: "Functional Movement & Yoga",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-2-1a985c10-1783482788313.webp",
      bio: "Former collegiate athlete focusing on holistic wellness, mobility, and functional strength training.",
      rating: 5.0,
      clients: "150+",
      tags: ["Yoga", "Mobility", "Athletic Prep"]
    },
    {
      name: "David 'Tank' Miller",
      specialty: "Powerlifting & Strength",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-1-c22e6eff-1783482787428.webp",
      bio: "Master of the big three. Helping people build raw power and technical proficiency in compound lifts.",
      rating: 4.8,
      clients: "180+",
      tags: ["Powerlifting", "Barbell", "Mass"]
    },
    {
      name: "Elena Rodriguez",
      specialty: "Nutrition & Fat Loss",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-2-1a985c10-1783482788313.webp",
      bio: "Certified nutritionist and fat loss coach. Believe in sustainable lifestyle changes over crash diets.",
      rating: 4.9,
      clients: "300+",
      tags: ["Nutrition", "Weight Loss", "HIIT"]
    }
  ];

  const [bookingDate, setBookingDate] = useState("");
  const [selectedTrainer, setSelectedTrainer] = useState<any>(null);

  const handleBooking = () => {
    if (!bookingDate) {
      toast.error("Please select a date and time");
      return;
    }
    toast.success(`Session booked with ${selectedTrainer.name} for ${bookingDate}!`);
    setBookingDate("");
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl font-black italic tracking-tighter">ELITE COACHES</h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
          Work with the world's most dedicated fitness professionals to reach your peak performance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {trainers.map((trainer, i) => (
          <Card key={i} className="overflow-hidden border-none shadow-xl flex flex-col md:flex-row bg-card group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-full md:w-2/5 relative h-72 md:h-auto overflow-hidden">
              <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
              <div className="absolute bottom-4 left-4 text-white md:hidden">
                <h3 className="text-2xl font-black italic">{trainer.name}</h3>
                <p className="text-sm font-bold opacity-80">{trainer.specialty}</p>
              </div>
            </div>
            <CardContent className="p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="hidden md:block">
                  <h3 className="text-3xl font-black italic mb-1">{trainer.name}</h3>
                  <p className="text-primary font-bold text-sm uppercase tracking-widest">{trainer.specialty}</p>
                </div>
                
                <div className="flex gap-2">
                  {trainer.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="font-bold">{tag}</Badge>
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed">{trainer.bio}</p>

                <div className="flex items-center gap-8 py-4 border-y border-zinc-100 dark:border-zinc-800">
                  <div className="text-center">
                    <p className="text-2xl font-black flex items-center gap-1 justify-center">{trainer.rating} <Star className="w-4 h-4 fill-primary text-primary" /></p>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Rating</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black">{trainer.clients}</p>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Active Clients</p>
                  </div>
                  <div className="flex gap-4 ml-auto">
                    <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                    <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                    <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      className="w-full font-black italic tracking-wider h-12" 
                      onClick={() => setSelectedTrainer(trainer)}
                    >
                      BOOK 1-ON-1 SESSION
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-black italic">Book with {selectedTrainer?.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-widest">Select Date & Time</label>
                        <input 
                          type="datetime-local" 
                          className="w-full p-3 bg-muted rounded-md border font-medium"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                        />
                      </div>
                      <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                        <p className="text-sm text-muted-foreground">
                          <strong>Note:</strong> Sessions are 60 minutes. You will receive a confirmation email with a meeting link or gym location details.
                        </p>
                      </div>
                      <Button className="w-full font-bold h-12" onClick={handleBooking}>CONFIRM BOOKING</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
