import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, MessageSquare, Share2, MoreHorizontal, Image as ImageIcon, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Community() {
  const posts = [
    {
      user: "Jake Thompson",
      avatar: "JT",
      time: "2h ago",
      content: "Just smashed my 1RM deadlift today! 405lbs never felt so light. Huge thanks to @Tank for the form tips! 🚀🔥",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/workout-1-c22e6eff-1783482787428.webp",
      likes: 124,
      comments: 18,
      tags: ["PersonalRecord", "Strength"]
    },
    {
      user: "Sarah Chen",
      avatar: "SC",
      time: "5h ago",
      content: "Join me tomorrow morning for a special Sunrise Flow session on the outdoor deck! Perfect way to start the week. 🧘‍♀️✨",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/trainer-2-1a985c10-1783482788313.webp",
      likes: 89,
      comments: 12,
      tags: ["Yoga", "Wellness"]
    },
    {
      user: "Mike Ross",
      avatar: "MR",
      time: "1d ago",
      content: "Meal prep Sunday done! 12 meals ready for the week. High protein, clean carbs. No excuses! 🥗🍗",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/recipe-1-5b52e6f5-1783482788491.webp",
      likes: 215,
      comments: 34,
      tags: ["MealPrep", "Nutrition"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-5xl font-black italic tracking-tighter mb-2">COMMUNITY FEED</h1>
        <p className="text-muted-foreground text-lg">Connect, share, and grow with fellow members.</p>
      </div>

      {/* Create Post */}
      <Card className="mb-12 border-none shadow-lg">
        <CardContent className="p-6 space-y-4">
          <div className="flex gap-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary text-primary-foreground font-black">ME</AvatarFallback>
            </Avatar>
            <Input 
              placeholder="What's your latest win?" 
              className="flex-1 bg-muted border-none h-12 text-lg focus-visible:ring-primary"
            />
          </div>
          <div className="flex justify-between items-center pt-4 border-t">
            <div className="flex gap-4">
              <Button variant="ghost" size="sm" className="font-bold gap-2">
                <ImageIcon className="w-5 h-5 text-primary" /> Photo
              </Button>
              <Button variant="ghost" size="sm" className="font-bold gap-2">
                <MessageSquare className="w-5 h-5 text-blue-500" /> Video
              </Button>
            </div>
            <Button className="font-bold px-8">POST <Send className="ml-2 w-4 h-4" /></Button>
          </div>
        </CardContent>
      </Card>

      {/* Feed */}
      <div className="space-y-8">
        {posts.map((post, i) => (
          <Card key={i} className="border-none shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            <CardHeader className="p-6 flex flex-row items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12 border-2 border-primary">
                  <AvatarFallback className="font-black italic">{post.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-black text-lg italic">{post.user}</h3>
                  <p className="text-xs text-muted-foreground font-bold">{post.time}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="px-6 pb-6 space-y-4">
                <p className="text-lg leading-relaxed">{post.content}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="font-bold text-xs">#{tag}</Badge>
                  ))}
                </div>
              </div>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 font-black italic hover:text-primary transition-colors">
                    <Heart className="w-6 h-6" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-2 font-black italic hover:text-primary transition-colors">
                    <MessageSquare className="w-6 h-6" /> {post.comments}
                  </button>
                </div>
                <button className="hover:text-primary transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
