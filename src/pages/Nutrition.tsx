import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Clock, Flame, Utensils, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Nutrition() {
  const recipes = [
    {
      title: "Mediterranean Quinoa Bowl",
      desc: "Packed with fiber, healthy fats, and lean protein for sustained energy.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/recipe-1-5b52e6f5-1783482788491.webp",
      calories: 450,
      protein: "25g",
      time: "20 min",
      type: "Lunch"
    },
    {
      title: "Protein Berry Smoothie Bowl",
      desc: "Antioxidant-rich breakfast to kickstart your metabolism and muscle recovery.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/recipe-2-b63c9684-1783482787105.webp",
      calories: 320,
      protein: "30g",
      time: "10 min",
      type: "Breakfast"
    },
    {
      title: "Zesty Grilled Salmon",
      desc: "Omega-3 rich dinner served with roasted asparagus and lemon zest.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/recipe-1-5b52e6f5-1783482788491.webp",
      calories: 520,
      protein: "42g",
      time: "25 min",
      type: "Dinner"
    },
    {
      title: "Avocado & Egg Power Toast",
      desc: "The perfect balance of complex carbs, healthy fats, and quality protein.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/36f6b354-856b-495d-a5d3-4d85ee90c0d9/recipe-2-b63c9684-1783482787105.webp",
      calories: 380,
      protein: "18g",
      time: "12 min",
      type: "Breakfast"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter mb-2">FUEL YOUR PERFORMANCE</h1>
          <p className="text-muted-foreground text-lg">Nutrition is 70% of the battle. Master it.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Search recipes..." className="pl-10" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Guides */}
        <div className="lg:col-span-1 space-y-8">
          <div>
            <h3 className="text-xl font-black italic mb-4">NUTRITION GUIDES</h3>
            <div className="space-y-4">
              {[
                "Macro Tracking 101",
                "Meal Prep Efficiency",
                "Supplement Essentials",
                "Hydration Strategies"
              ].map(guide => (
                <div key={guide} className="p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors cursor-pointer group flex items-center justify-between">
                  <span className="font-bold">{guide}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          <Card className="bg-primary text-primary-foreground border-none">
            <CardContent className="p-6 space-y-4">
              <h4 className="text-xl font-black italic">GET A CUSTOM PLAN</h4>
              <p className="text-sm opacity-90">Our nutritionists will build a plan tailored to your body type and goals.</p>
              <Button variant="secondary" className="w-full font-bold">START SURVEY</Button>
            </CardContent>
          </Card>
        </div>

        {/* Recipe Grid */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-8 h-12">
              <TabsTrigger value="all" className="px-8 font-bold">All</TabsTrigger>
              <TabsTrigger value="breakfast" className="px-8 font-bold">Breakfast</TabsTrigger>
              <TabsTrigger value="lunch" className="px-8 font-bold">Lunch</TabsTrigger>
              <TabsTrigger value="dinner" className="px-8 font-bold">Dinner</TabsTrigger>
              <TabsTrigger value="snacks" className="px-8 font-bold">Snacks</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-0">
              {recipes.map((recipe, i) => (
                <Card key={i} className="overflow-hidden group border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <div className="relative h-64 overflow-hidden">
                    <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 text-black font-bold border-none">{recipe.type}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-2xl font-black italic">{recipe.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{recipe.desc}</p>
                    <div className="flex items-center gap-6 pt-4 border-t text-sm font-bold">
                      <div className="flex items-center gap-1 text-orange-500">
                        <Flame className="w-4 h-4" />
                        {recipe.calories} kcal
                      </div>
                      <div className="flex items-center gap-1 text-blue-500">
                        <Utensils className="w-4 h-4" />
                        {recipe.protein} protein
                      </div>
                      <div className="flex items-center gap-1 text-zinc-500">
                        <Clock className="w-4 h-4" />
                        {recipe.time}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
            {/* Other tab contents would filter the recipes */}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
