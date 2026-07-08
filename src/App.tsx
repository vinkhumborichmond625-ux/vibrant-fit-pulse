import { Routes, Route, Link, useLocation } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { 
  Dumbbell, 
  Users, 
  Apple, 
  Calendar, 
  LayoutDashboard, 
  PlayCircle, 
  Users2, 
  CreditCard,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";

// Pages (to be implemented)
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Trainers from "./pages/Trainers";
import Nutrition from "./pages/Nutrition";
import Schedule from "./pages/Schedule";
import Dashboard from "./pages/Dashboard";
import Videos from "./pages/Videos";
import Community from "./pages/Community";
import Membership from "./pages/Membership";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Programs", href: "/programs", icon: Dumbbell },
    { name: "Trainers", href: "/trainers", icon: Users },
    { name: "Nutrition", href: "/nutrition", icon: Apple },
    { name: "Schedule", href: "/schedule", icon: Calendar },
    { name: "Videos", href: "/videos", icon: PlayCircle },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Community", href: "/community", icon: Users2 },
    { name: "Pricing", href: "/membership", icon: CreditCard },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold italic tracking-tighter text-primary">
          <Dumbbell className="w-8 h-8" />
          <span>VITALITY</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button size="sm" className="font-bold">JOIN NOW</Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 text-lg font-medium ${
                  location.pathname === link.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
            <Button className="w-full font-bold">JOIN NOW</Button>
          </div>
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-muted py-12 border-t">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold italic tracking-tighter text-primary">
            <Dumbbell className="w-8 h-8" />
            <span>VITALITY</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Empowering your fitness journey with expert guidance, motivational community, and science-backed nutrition.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Pages</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/programs">Workout Programs</Link></li>
            <li><Link to="/trainers">Personal Trainers</Link></li>
            <li><Link to="/nutrition">Nutrition Guides</Link></li>
            <li><Link to="/schedule">Class Schedule</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Community</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/community">Member Feed</Link></li>
            <li><Link to="/videos">Exercise Library</Link></li>
            <li><Link to="/membership">Membership Plans</Link></li>
            <li><Link to="/dashboard">My Progress</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Newsletter</h4>
          <p className="text-sm text-muted-foreground mb-4">Get fitness tips and exclusive offers.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-background border rounded-md px-3 py-2 text-sm flex-1"
            />
            <Button size="sm">Sub</Button>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Vitality Fitness. All rights reserved.
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground flex flex-col scroll-smooth">
        <Navigation />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/trainers" element={<Trainers />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/community" element={<Community />} />
            <Route path="/membership" element={<Membership />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-center" />
      </div>
    </BrowserRouter>
  );
}

export default App;
