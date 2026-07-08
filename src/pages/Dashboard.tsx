import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  TrendingUp, 
  Calendar, 
  Award, 
  Flame, 
  Dumbbell, 
  Target,
  ChevronRight
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

export default function Dashboard() {
  const workoutData = [
    { day: "Mon", weight: 185, cal: 450 },
    { day: "Tue", weight: 184, cal: 520 },
    { day: "Wed", weight: 184, cal: 310 },
    { day: "Thu", weight: 183, cal: 600 },
    { day: "Fri", weight: 183, cal: 480 },
    { day: "Sat", weight: 182, cal: 750 },
    { day: "Sun", weight: 182, cal: 300 },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter mb-2">WELCOME BACK, CHAMP!</h1>
          <p className="text-muted-foreground text-lg">Consistency is the key to extraordinary results.</p>
        </div>
        <div className="flex gap-4">
          <Button className="font-bold h-12 px-6">LOG WORKOUT</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Active Streak", val: "12 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10" },
          { label: "Total Volume", val: "45.2 Tons", icon: Dumbbell, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Avg Calories", val: "485 kcal", icon: Activity, color: "text-red-500", bg: "bg-red-500/10" },
          { label: "Goal Progress", val: "78%", icon: Target, color: "text-green-500", bg: "bg-green-500/10" },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black italic">{stat.val}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Main Chart */}
        <Card className="lg:col-span-2 border-none shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-black italic">VOLUME OVERVIEW</CardTitle>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={workoutData}>
                <defs>
                  <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 'bold'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 'bold'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="cal" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorCal)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sidebar Progress */}
        <div className="space-y-8">
          <Card className="border-none shadow-lg bg-primary text-primary-foreground">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black italic">WEEKLY GOAL</h3>
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span>Workouts</span>
                  <span>4 / 5</span>
                </div>
                <Progress value={80} className="bg-white/20" />
                <p className="text-xs opacity-80">You're on track! Just one more session to hit your weekly target.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl font-black italic">UPCOMING SESSIONS</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  { time: "Today, 6:00 PM", class: "Morning Blitz HIIT", coach: "Marcus" },
                  { time: "Tomorrow, 8:30 AM", class: "Zen Flow Yoga", coach: "Sarah" },
                ].map((session, i) => (
                  <div key={i} className="p-4 hover:bg-muted cursor-pointer transition-colors flex items-center justify-between group">
                    <div>
                      <p className="text-sm font-black italic">{session.class}</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">{session.time} • {session.coach}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                ))}
              </div>
              <div className="p-4 pt-2">
                <Button variant="link" className="p-0 h-auto font-bold text-xs text-primary">VIEW FULL SCHEDULE</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
