import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Clock, MapPin, User, ChevronLeft, ChevronRight } from "lucide-react";

export default function Schedule() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const currentDay = "Mon";

  const classes = [
    { time: "06:00 AM", name: "Morning Blitz HIIT", instructor: "Marcus Vane", room: "Studio A", intensity: "High", color: "text-red-500" },
    { time: "08:30 AM", name: "Zen Flow Yoga", instructor: "Sarah Chen", room: "Studio B", intensity: "Low", color: "text-blue-500" },
    { time: "10:00 AM", name: "Power Lifting 101", instructor: "Tank Miller", room: "Weight Room", intensity: "High", color: "text-red-500" },
    { time: "12:00 PM", name: "Core & Abs", instructor: "Elena Rodriguez", room: "Studio A", intensity: "Medium", color: "text-orange-500" },
    { time: "04:30 PM", name: "Functional Strength", instructor: "Marcus Vane", room: "Outdoor Deck", intensity: "Medium", color: "text-orange-500" },
    { time: "06:00 PM", name: "Zumba Party", instructor: "Sarah Chen", room: "Studio B", intensity: "Medium", color: "text-pink-500" },
    { time: "07:30 PM", name: "Evening Mobility", instructor: "Elena Rodriguez", room: "Studio A", intensity: "Low", color: "text-blue-500" },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter mb-2">CLASS SCHEDULE</h1>
          <p className="text-muted-foreground text-lg">Book your spot in our high-energy group sessions.</p>
        </div>
        <div className="flex items-center gap-4 bg-muted p-1 rounded-lg">
          <Button variant="ghost" size="icon"><ChevronLeft className="w-4 h-4" /></Button>
          <span className="font-bold px-4">October 2023</span>
          <Button variant="ghost" size="icon"><ChevronRight className="w-4 h-4" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-8 overflow-x-auto scrollbar-hide">
        {days.map(day => (
          <div 
            key={day} 
            className={`text-center p-3 md:p-4 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 ${
              day === currentDay ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
            }`}
          >
            <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-80">{day}</p>
            <p className="text-lg md:text-2xl font-black">{(days.indexOf(day) + 12)}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {classes.map((c, i) => (
          <Card key={i} className="group hover:border-primary transition-all duration-300 overflow-hidden">
            <CardContent className="p-0 flex flex-col md:flex-row items-stretch">
              <div className="w-full md:w-48 bg-muted p-6 flex flex-col justify-center items-center text-center border-r">
                <Clock className="w-5 h-5 text-muted-foreground mb-2" />
                <p className="text-xl font-black italic">{c.time}</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">60 MIN</p>
              </div>
              
              <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-black italic">{c.name}</h3>
                    <Badge variant="outline" className={`font-bold ${c.color} border-current`}>
                      {c.intensity}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-6 mt-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="w-4 h-4" />
                      <span className="font-bold">{c.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="font-bold">{c.room}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold">12/25 Spots</p>
                    <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-primary" style={{ width: '48%' }} />
                    </div>
                  </div>
                  <Button className="font-black italic px-8 h-12">BOOK SPOT</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
