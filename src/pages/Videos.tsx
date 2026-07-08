import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Play, Clock, Share2, Bookmark } from "lucide-react";

export default function Videos() {
  const categories = ["All", "Strength", "Cardio", "Mobility", "Technique", "Nutrition"];
  
  const videos = [
    {
      title: "Proper Deadlift Form Guide",
      duration: "12:45",
      author: "Tank Miller",
      views: "1.2M",
      category: "Technique",
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-1-c22e6eff-1783482787428.webp"
    },
    {
      title: "15-Min Kettlebell HIIT",
      duration: "18:20",
      author: "Marcus Vane",
      views: "850K",
      category: "Cardio",
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/gym-interior-6335956b-1783482787812.webp"
    },
    {
      title: "Shoulder Mobility Routine",
      duration: "08:15",
      author: "Sarah Chen",
      views: "420K",
      category: "Mobility",
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-2-cfa117b4-1783482789098.webp"
    },
    {
      title: "Pre-Workout Meal Prep",
      duration: "15:30",
      author: "Elena Rodriguez",
      views: "600K",
      category: "Nutrition",
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/recipe-1-5b52e6f5-1783482788491.webp"
    },
    {
      title: "Advanced Squat Variations",
      duration: "22:10",
      author: "Tank Miller",
      views: "300K",
      category: "Strength",
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/hero-banner-d8fdad9f-1783482787924.webp"
    },
    {
      title: "Morning Vinyasa Flow",
      duration: "45:00",
      author: "Sarah Chen",
      views: "1.1M",
      category: "Mobility",
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-2-1a985c10-1783482788313.webp"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter mb-2">EXERCISE LIBRARY</h1>
          <p className="text-muted-foreground text-lg">Master your form and learn from the pros.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Search exercises..." className="pl-10 h-12" />
        </div>
      </div>

      <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map(cat => (
          <Button key={cat} variant={cat === "All" ? "default" : "outline"} className="rounded-full px-8 font-bold">
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video, i) => (
          <Card key={i} className="overflow-hidden border-none shadow-lg group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="relative aspect-video">
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/80 text-white text-[10px] font-black px-2 py-1 rounded">
                {video.duration}
              </div>
              <div className="absolute top-3 left-3">
                <Badge className="bg-white/90 text-black border-none font-bold uppercase text-[10px]">
                  {video.category}
                </Badge>
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-black italic leading-tight mb-4 group-hover:text-primary transition-colors">{video.title}</h3>
              <div className="flex justify-between items-center text-sm font-bold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-zinc-200" />
                  <span>{video.author}</span>
                </div>
                <span>{video.views} views</span>
              </div>
              <div className="flex gap-4 mt-6 pt-4 border-t">
                <Button variant="ghost" size="sm" className="flex-1 font-bold gap-2">
                  <Bookmark className="w-4 h-4" /> SAVE
                </Button>
                <Button variant="ghost" size="sm" className="flex-1 font-bold gap-2">
                  <Share2 className="w-4 h-4" /> SHARE
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
