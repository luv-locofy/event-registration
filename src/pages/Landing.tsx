import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";
import { useLandingContent } from "@/hooks/useLandingContent";
import { LANDING_DEFAULTS } from "@/lib/landing-defaults";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  Puzzle,
  ArrowRight,
  Zap,
  Star,
  ChevronUp,
  ChevronDown,
  Sparkles,
  PieChart,
  BarChart2,
  UserCheck,
} from "lucide-react";

import eventChill from "@/assets/event-chill-code-workshop.jpg";
import eventHackathon from "@/assets/event-hackathon-ai.jpg";
import eventJam from "@/assets/event-late-night-jam.jpg";
import eventStartup from "@/assets/event-startup-weekend.jpg";
import eventSummit from "@/assets/event-vibe-coding-summit.jpg";
import avatarSarah from "@/assets/avatar-sarah.jpg";
import avatarMarcus from "@/assets/avatar-marcus.jpg";
import avatarPriya from "@/assets/avatar-priya.jpg";
import shotPages from "@/assets/feature-pages.png";
import shotIntegrations from "@/assets/feature-integrations.png";


// Feature illustration colors live here; titles/descriptions come from useLandingContent.
const featureBg = [
  "bg-[hsl(340,75%,95%)]",
  "bg-[hsl(170,60%,92%)]",
  "bg-[hsl(45,90%,92%)]",
  "bg-[hsl(250,60%,94%)]",
];

// Real avatar URLs
const AVATAR_URLS = [
  "https://i.pravatar.cc/150?img=1",
  "https://i.pravatar.cc/150?img=5",
  "https://i.pravatar.cc/150?img=8",
  "https://i.pravatar.cc/150?img=9",
  "https://i.pravatar.cc/150?img=12",
  "https://i.pravatar.cc/150?img=16",
];

// Logo URLs from CDN
const LOGO_URLS = [
  { src: "https://cdn.jsdelivr.net/gh/gilbarbara/logos@main/logos/slack-icon.svg", name: "Slack" },
  { src: "https://cdn.jsdelivr.net/gh/gilbarbara/logos@main/logos/zoom-icon.svg", name: "Zoom" },
  { src: "https://cdn.jsdelivr.net/gh/gilbarbara/logos@main/logos/hubspot.svg", name: "HubSpot" },
  { src: "https://cdn.jsdelivr.net/gh/gilbarbara/logos@main/logos/mailchimp-freddie.svg", name: "Mailchimp" },
  { src: "https://cdn.jsdelivr.net/gh/gilbarbara/logos@main/logos/google-calendar.svg", name: "Calendar" },
  { src: "https://cdn.jsdelivr.net/gh/gilbarbara/logos@main/logos/stripe.svg", name: "Stripe" },
];

type BentoAccents = { integrationCircle: string; attendeeBorder: string; analyticsBars: string; analyticsAccent: string; pageButton: string };

function IllustrationPages({ accents }: { accents: BentoAccents }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-[85%] bg-white/80 rounded-xl shadow-lg overflow-hidden">
        <img src={eventSummit} alt="Event page preview" className="w-full h-28 object-cover" />
        <div className="p-3 space-y-2.5">
          <h4 className="text-[11px] font-bold text-foreground truncate">Vibe coding summit 2026</h4>
          <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
            <span>📅 Apr 19, 2026</span>
            <span>📍 San Francisco</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-muted-foreground w-12">Name</span>
              <div className="h-5 bg-muted rounded-md flex-1" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-muted-foreground w-12">Email</span>
              <div className="h-5 bg-muted rounded-md flex-1" />
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <div className="h-7 rounded-full flex-1 flex items-center justify-center" style={{ backgroundColor: accents.pageButton }}>
              <span className="text-[9px] text-white font-semibold">Register now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IllustrationAnalytics({ accents }: { accents: BentoAccents }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-[85%] bg-white/80 rounded-xl shadow-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <BarChart2 className="w-4 h-4" style={{ color: accents.analyticsAccent }} />
          <span className="text-[10px] font-bold" style={{ color: accents.analyticsAccent }}>Live</span>
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accents.analyticsBars }} />
        </div>
        <div className="flex items-end gap-1.5 h-20">
          {[40, 65, 30, 55, 80, 45, 70].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, backgroundColor: accents.analyticsBars }} />
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
            <span key={d} className="text-[7px] text-muted-foreground flex-1 text-center">{d}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function IllustrationIntegrations({ accents }: { accents: BentoAccents }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-16 h-16 rounded-full flex items-center justify-center z-10" style={{ backgroundColor: accents.integrationCircle }}>
        <Puzzle className="w-8 h-8 text-white" />
      </div>
      {LOGO_URLS.map((logo, i) => {
        const angle = (i * 60 - 90) * Math.PI / 180;
        const r = 85;
        return (
          <div key={i} className="absolute w-14 h-14 rounded-xl bg-white/80 shadow-md flex items-center justify-center" style={{ left: `calc(50% + ${Math.cos(angle) * r}px - 28px)`, top: `calc(50% + ${Math.sin(angle) * r}px - 28px)` }}>
            <img src={logo.src} alt={logo.name} className="w-8 h-8" />
          </div>
        );
      })}
    </div>
  );
}

function IllustrationAttendees({ accents }: { accents: BentoAccents }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="grid grid-cols-3 gap-4">
        {AVATAR_URLS.map((url, i) => (
          <div key={i} className="w-16 h-16 rounded-full overflow-hidden shadow-md border-[3px]" style={{ borderColor: accents.attendeeBorder }}>
            <img src={url} alt={`Attendee ${i + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

const ILLUSTRATIONS = [IllustrationPages, IllustrationAnalytics, IllustrationIntegrations, IllustrationAttendees];

const fontWeightOptions = [
  { label: "Medium (500)", value: 500 },
  { label: "Semibold (600)", value: 600 },
  { label: "Bold (700)", value: 700 },
  { label: "Extrabold (800)", value: 800 },
];

const CONFETTI_COLORS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6BCB", "#FF9F43"];
const CONFETTI_SHAPES = ["circle", "square", "triangle", "line"] as const;

// Seeded positions for each corner cluster
const cornerSeeds = [
  // top-left
  [
    { x: -40, y: -20, shape: 0, color: 0, rot: 12, baseSize: 12 },
    { x: 220, y: -30, shape: 1, color: 1, rot: 45, baseSize: 8 },
    { x: -25, y: 200, shape: 2, color: 2, rot: -20, baseSize: 14 },
    { x: 240, y: 50, shape: 0, color: 3, rot: 0, baseSize: 5 },
    { x: -30, y: 100, shape: 3, color: 4, rot: 30, baseSize: 10 },
    { x: 200, y: 200, shape: 1, color: 1, rot: 15, baseSize: 6 },
    { x: 100, y: -35, shape: 0, color: 5, rot: 0, baseSize: 7 },
    { x: -45, y: 150, shape: 2, color: 0, rot: 55, baseSize: 9 },
  ],
  // bottom-left
  [
    { x: 230, y: -20, shape: 1, color: 1, rot: 22, baseSize: 7 },
    { x: -35, y: 40, shape: 2, color: 3, rot: 15, baseSize: 12 },
    { x: 40, y: -30, shape: 0, color: 0, rot: 0, baseSize: 10 },
    { x: 220, y: 190, shape: 3, color: 2, rot: -40, baseSize: 10 },
    { x: -20, y: 200, shape: 1, color: 4, rot: 60, baseSize: 6 },
    { x: 150, y: -40, shape: 0, color: 5, rot: 0, baseSize: 8 },
    { x: -50, y: 120, shape: 2, color: 1, rot: 35, baseSize: 11 },
    { x: 250, y: 80, shape: 3, color: 0, rot: -15, baseSize: 9 },
  ],
  // top-right
  [
    { x: 230, y: -25, shape: 0, color: 4, rot: 0, baseSize: 10 },
    { x: -35, y: 70, shape: 1, color: 1, rot: 35, baseSize: 7 },
    { x: 40, y: -30, shape: 2, color: 2, rot: 40, baseSize: 13 },
    { x: 240, y: 180, shape: 0, color: 3, rot: 0, baseSize: 5 },
    { x: -25, y: 190, shape: 3, color: 0, rot: -25, baseSize: 10 },
    { x: 100, y: -40, shape: 1, color: 5, rot: 20, baseSize: 8 },
    { x: -50, y: 140, shape: 0, color: 4, rot: 0, baseSize: 6 },
    { x: 250, y: 60, shape: 2, color: 2, rot: -50, baseSize: 11 },
  ],
  // bottom-right
  [
    { x: -40, y: 30, shape: 1, color: 3, rot: 18, baseSize: 8 },
    { x: 230, y: -25, shape: 2, color: 1, rot: -30, baseSize: 14 },
    { x: 50, y: 200, shape: 0, color: 4, rot: 0, baseSize: 8 },
    { x: 240, y: 100, shape: 3, color: 2, rot: 50, baseSize: 10 },
    { x: 20, y: -30, shape: 0, color: 0, rot: 0, baseSize: 6 },
    { x: -30, y: 160, shape: 1, color: 5, rot: -40, baseSize: 7 },
    { x: 180, y: -45, shape: 2, color: 3, rot: 25, baseSize: 10 },
    { x: -45, y: 90, shape: 0, color: 1, rot: 0, baseSize: 9 },
  ],
];

function ConfettiLayer({ size, opacity, count, spread }: { size: number; opacity: number; count: number; spread: number }) {
  const corners = [
    { side: "left" as const, vSide: "top" as const, originX: 105, originY: 95 },
    { side: "left" as const, vSide: "bottom" as const, originX: 95, originY: -95 },
    { side: "right" as const, vSide: "top" as const, originX: -105, originY: 95 },
    { side: "right" as const, vSide: "bottom" as const, originX: -105, originY: -95 },
  ];

  return (
    <div className="hidden md:block absolute inset-0 pointer-events-none overflow-visible" aria-hidden="true">
      {corners.map((corner, ci) =>
        cornerSeeds[ci].slice(0, count).map((seed, si) => {
          const s = seed.baseSize * size;
          const finalX = seed.x * spread;
          const finalY = seed.y * spread;
          const color = CONFETTI_COLORS[seed.color % CONFETTI_COLORS.length];
          const shape = CONFETTI_SHAPES[seed.shape % CONFETTI_SHAPES.length];

          const sharedMotion = {
            initial: {
              [corner.side]: corner.originX,
              [corner.vSide]: Math.abs(corner.originY),
              opacity: 0,
              scale: 0,
              rotate: 0,
            },
            animate: {
              [corner.side]: finalX,
              [corner.vSide]: finalY < 0 ? Math.abs(finalY) : finalY,
              opacity,
              scale: 1,
              rotate: seed.rot,
            },
            transition: {
              delay: 0.8 + si * 0.06 + ci * 0.04,
              duration: 0.5,
              type: "spring" as const,
              stiffness: 200,
              damping: 15,
            },
          };

          const posStyle: React.CSSProperties = { position: "absolute" };

          if (shape === "circle") {
            return <motion.div key={`${ci}-${si}`} {...sharedMotion} style={{ ...posStyle, width: s, height: s, borderRadius: "50%", backgroundColor: color }} />;
          }
          if (shape === "square") {
            return <motion.div key={`${ci}-${si}`} {...sharedMotion} style={{ ...posStyle, width: s, height: s, borderRadius: 2, backgroundColor: color }} />;
          }
          if (shape === "line") {
            return <motion.div key={`${ci}-${si}`} {...sharedMotion} style={{ ...posStyle, width: s, height: s * 0.25, borderRadius: 99, backgroundColor: color }} />;
          }
          // triangle
          const half = s / 2;
          return (
            <motion.div
              key={`${ci}-${si}`}
              {...sharedMotion}
              style={{
                ...posStyle,
                width: 0,
                height: 0,
                borderLeft: `${half}px solid transparent`,
                borderRight: `${half}px solid transparent`,
                borderBottom: `${s * 0.85}px solid ${color}`,
                backgroundColor: "transparent",
              }}
            />
          );
        })
      )}
    </div>
  );
}

const Landing = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { role, loading: roleLoading } = useUserRole();

  // Authenticated users skip the marketing page and land on their role-based home.
  useEffect(() => {
    if (authLoading || !user) return;
    if (roleLoading || !role) return;
    navigate(role === "organizer" ? "/dashboard/events" : "/dashboard/home", { replace: true });
  }, [user, authLoading, role, roleLoading, navigate]);

  const redirectingAuthenticatedUser = !authLoading && !!user && (roleLoading || !!role);

  const { data: landing } = useLandingContent();
  const hero = landing?.content.hero ?? LANDING_DEFAULTS.hero;
  const popular = landing?.content.popular_events ?? LANDING_DEFAULTS.popular_events;
  const featuresContent = landing?.content.features ?? LANDING_DEFAULTS.features;
  const testimonialsContent = landing?.content.testimonials ?? LANDING_DEFAULTS.testimonials;
  const ctaContent = landing?.content.cta ?? LANDING_DEFAULTS.cta;
  const rotatingWords = hero.rotating_words;

  const [wordIndex, setWordIndex] = useState(0);
  const [navVisible, setNavVisible] = useState(false);
  const [devOpen, setDevOpen] = useState(false);
  const [titleWeight, setTitleWeight] = useState(700);
  const [confettiSize, setConfettiSize] = useState(2.5);
  const [confettiOpacity, setConfettiOpacity] = useState(0.8);
  const [confettiCount, setConfettiCount] = useState(8);
  const [confettiSpread, setConfettiSpread] = useState(1.0);
  const [bentoStyle, setBentoStyle] = useState(0);

  // Bento color presets
  const bentoPresets = [
    {
      label: "Playful",
      cardBg: "bg-muted/50",
      colors: ["bg-[hsl(340,75%,95%)]", "bg-[hsl(170,60%,92%)]", "bg-[hsl(45,90%,92%)]", "bg-[hsl(250,60%,94%)]"],
      accents: { integrationCircle: "hsl(45,80%,45%)", attendeeBorder: "hsl(250,60%,80%)", analyticsBars: "hsl(170,60%,50%)", analyticsAccent: "hsl(170,60%,40%)", pageButton: "hsl(340,75%,58%)" },
    },
    {
      label: "Neutral",
      cardBg: "bg-background",
      colors: ["bg-background", "bg-background", "bg-background", "bg-background"],
      accents: { integrationCircle: "hsl(45,90%,50%)", attendeeBorder: "hsl(250,65%,65%)", analyticsBars: "hsl(170,65%,45%)", analyticsAccent: "hsl(170,65%,35%)", pageButton: "hsl(340,80%,55%)" },
    },
    {
      label: "Vivid",
      cardBg: "bg-muted/50",
      colors: ["bg-[hsl(340,75%,90%)]", "bg-[hsl(170,60%,86%)]", "bg-[hsl(45,90%,86%)]", "bg-[hsl(250,60%,90%)]"],
      accents: { integrationCircle: "hsl(45,90%,50%)", attendeeBorder: "hsl(250,65%,65%)", analyticsBars: "hsl(170,65%,45%)", analyticsAccent: "hsl(170,65%,35%)", pageButton: "hsl(340,80%,55%)" },
    },
  ];
  const currentPreset = bentoPresets[bentoStyle] ?? bentoPresets[0];

  useEffect(() => {
    if (!rotatingWords.length) return;
    setWordIndex(0);
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingWords]);

  useEffect(() => {
    const handleScroll = () => {
      setNavVisible(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Apply title weight globally
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("h1,h2,h3,h4,h5,h6,.font-display").forEach((el) => {
      el.style.fontWeight = String(titleWeight);
    });
  }, [titleWeight]);

  if (redirectingAuthenticatedUser) return null;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navbar — hidden until scroll */}
      <motion.nav
        className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md"
        initial={{ y: -100 }}
        animate={{ y: navVisible ? 0 : -100 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-[72px] px-6 lg:px-8">
          <Link to="/">
            <Logo size="md" />
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-sm font-medium" asChild>
              <Link to="/auth">Log in</Link>
            </Button>
            <Button className="hidden sm:inline-flex text-sm font-semibold" asChild>
              <Link to="/auth">Sign up</Link>
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Radial brand glow */}
        <div className="absolute inset-x-0 top-0 -z-0 pointer-events-none" aria-hidden="true">
          <div className="mx-auto h-[720px] w-[120%] -translate-x-[10%] bg-[radial-gradient(ellipse_at_50%_0%,hsl(340_75%_92%/_0.85)_0%,hsl(340_75%_96%/_0.4)_35%,transparent_70%)]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="relative min-h-[620px] flex items-center justify-center">

            {/* Confetti shapes behind cards — dynamic */}
            <ConfettiLayer size={confettiSize} opacity={confettiOpacity} count={confettiCount} spread={confettiSpread} />
            {/* Top-left card */}
            <motion.div
              className="hidden md:block absolute left-[-100px] lg:left-[-40px] top-[20px] w-[200px] lg:w-[260px]"
              initial={{ opacity: 0, scale: 0.3, x: -80, y: -60 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-lg rotate-[6deg]">
                <img src={eventChill} alt="Chill code workshop" className="w-full h-[150px] object-cover" />
                <div className="bg-card px-3 py-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Workshop</span>
                </div>
              </div>
            </motion.div>

            {/* Bottom-left card */}
            <motion.div
              className="hidden md:block absolute left-[-120px] lg:left-[-60px] bottom-[20px] w-[200px] lg:w-[260px]"
              initial={{ opacity: 0, scale: 0.3, x: -80, y: 60 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.35 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-lg rotate-[-5deg]">
                <img src={eventJam} alt="Late night jam" className="w-full h-[150px] object-cover" />
                <div className="bg-card px-3 py-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Social</span>
                </div>
              </div>
            </motion.div>

            {/* Top-right card */}
            <motion.div
              className="hidden md:block absolute right-[-100px] lg:right-[-40px] top-[20px] w-[200px] lg:w-[260px]"
              initial={{ opacity: 0, scale: 0.3, x: 80, y: -60 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.25 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-lg rotate-[-6deg]">
                <img src={eventStartup} alt="Startup weekend" className="w-full h-[150px] object-cover" />
                <div className="bg-card px-3 py-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Hackathon</span>
                </div>
              </div>
            </motion.div>

            {/* Bottom-right card */}
            <motion.div
              className="hidden md:block absolute right-[-120px] lg:right-[-60px] bottom-[20px] w-[200px] lg:w-[260px]"
              initial={{ opacity: 0, scale: 0.3, x: 80, y: 60 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.4 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-lg rotate-[5deg]">
                <img src={eventSummit} alt="Vibe coding summit" className="w-full h-[150px] object-cover" />
                <div className="bg-card px-3 py-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Conference</span>
                </div>
              </div>
            </motion.div>

            {/* Center — headline */}
            <motion.div
              className="text-center max-w-3xl mx-auto relative z-10"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-center mb-6">
                <Logo size="lg" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="inline-flex items-center gap-2 mb-7 bg-primary/10 text-primary px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.18em] uppercase"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
                </span>
                {hero.badge}
              </motion.div>
              <h1 className="text-5xl sm:text-6xl lg:text-[68px] 2xl:text-[80px] font-display tracking-[-0.035em] leading-[0.95] text-foreground mb-7" style={{ fontWeight: titleWeight }}>
                {hero.headline_prefix}{" "}
                <span className="inline-grid justify-items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingWords[wordIndex]}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.35 }}
                      className="text-primary italic text-center col-start-1 row-start-1"
                    >
                      {rotatingWords[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                  {/* Invisible longest word to reserve space */}
                  <span className="invisible h-0 overflow-hidden col-start-1 row-start-1" aria-hidden="true">
                    {rotatingWords.reduce((a, b) => (a.length >= b.length ? a : b), "")}
                  </span>
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
                {hero.subhead}
              </p>
              <Button size="lg" className="text-base font-semibold px-9 h-14 shadow-xl shadow-foreground/10" asChild>
                <Link to="/auth">{hero.cta} <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

<div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 px-6 lg:grid-cols-2 py-6">
<p data-qa="M3" className="text-sm text-muted-foreground ">Tickets are going fast this week.</p>
<p data-qa="X1a" className="text-sm text-muted-foreground ">Leave the walkways open</p>
</div>
      {/* Event guide */}
<div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 px-6 lg:grid-cols-2 py-12">
<section aria-label="Plan" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h2 data-qa="C1" className="text-3xl font-bold text-foreground">Plan your event in one afternoon</h2>
<p data-qa="C2" className="text-sm text-muted-foreground ">Everything you need to announce a date, collect registrations and welcome your guests lives in one workspace.</p>

<button type="button" data-qa="C3"  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Start planning</button>
<p  className="text-sm text-muted-foreground ">Trusted by more than 4,000 community organisers.</p>
<h3 data-qa="O1" className="text-xl font-semibold text-foreground ">Your checklist at a glance</h3>
<p  className="text-sm text-muted-foreground ">Dates, budget and guests in one list.</p>
</div>
</section>
<section aria-label="Steps" className="rounded-2xl border border-border p-6 ">
<h3  className="text-xl font-semibold text-foreground ">From idea to recap</h3>
<ol className="mt-4 space-y-3">
<li data-qa="LI-a" className="flex items-center gap-4 rounded-xl bg-muted/40 p-4"><span data-qa="N-a" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">1</span><div><h4 data-qa="T-a" className="text-base font-semibold text-foreground ">Pick a date</h4><p data-qa="P-a" className="text-sm text-muted-foreground ">Choose a day that suits most guests.</p></div></li>
<li data-qa="LI-b" className="flex items-center gap-4 rounded-xl bg-muted/40 p-4"><span data-qa="N-b" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">2</span><div><h4 data-qa="T-b" className="text-base font-semibold text-foreground ">Set a budget</h4><p data-qa="P-b" className="text-sm text-muted-foreground ">Decide what you can spend before you book.</p></div></li>
<li data-qa="LI-d" className="flex items-center gap-4 rounded-xl bg-muted/40 p-4"><span data-qa="N-d" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">3</span><div><h4 data-qa="T-d" className="text-base font-semibold text-foreground ">Open registration</h4><p data-qa="P-d" className="text-sm text-muted-foreground ">Publish the page and share the link.</p></div></li>
<li data-qa="LI-e" className="flex items-center gap-4 rounded-xl bg-muted/40 p-4"><span data-qa="N-e" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">4</span><div><h4 data-qa="T-e" className="text-base font-semibold text-foreground ">Share the recap</h4><p data-qa="P-e" className="text-sm text-muted-foreground ">Send photos and slides the next morning.</p></div></li>
</ol>
</section>
<section aria-label="Speakers" className="rounded-2xl border border-border p-6 ">
<h3  className="text-xl font-semibold text-foreground ">Meet the speakers</h3>
<div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
<div data-qa="CARD-maya" className="rounded-xl bg-card p-5 shadow-sm"><img data-qa="IMG-maya" src={avatarSarah} alt="" className="h-24 w-full rounded-lg object-cover" /><h4 data-qa="SP-maya" className="text-base font-semibold text-foreground mt-3">Maya Chen</h4><p data-qa="ROLE-maya" className="text-sm text-muted-foreground ">Design lead at Northwind</p><a data-qa="VP-maya" href="#profile" className="mt-2 inline-block text-sm font-medium text-primary">View profile</a></div>
<div data-qa="CARD-lena" className="rounded-xl bg-card p-5 shadow-sm"><img data-qa="IMG-lena" src={avatarPriya} alt="" className="h-24 w-full rounded-lg object-cover" /><h4 data-qa="SP-lena" className="text-base font-semibold text-foreground mt-3">Lena Novak</h4><p data-qa="ROLE-lena" className="text-sm text-muted-foreground ">Community manager at Fieldnotes</p><a data-qa="VP-lena" href="#profile" className="mt-2 inline-block text-sm font-medium text-primary">View profile</a></div>
<div data-qa="CARD-theo" className="rounded-xl bg-card p-5 shadow-sm"><img data-qa="IMG-theo" src={eventJam} alt="" className="h-24 w-full rounded-lg object-cover" /><h4 data-qa="SP-theo" className="text-base font-semibold text-foreground mt-3">Theo Park</h4><p data-qa="ROLE-theo" className="text-sm text-muted-foreground ">Host of the Afterhours podcast</p><a data-qa="VP-theo" href="#profile" className="mt-2 inline-block text-sm font-medium text-primary">View profile</a></div>
</div>
</section>
<section aria-label="Access" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<p  className="text-sm text-muted-foreground ">Doors open at nine in the morning.</p>
<p  className="text-sm text-muted-foreground ">Lunch is served in the atrium.</p>
<p  className="text-sm text-muted-foreground ">Talks finish by six in the evening.</p>
<p  className="text-sm text-muted-foreground ">Drinks follow on the terrace.</p>
</div>
</section>
<section aria-label="Quote" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">What people say</h3>

<p  className="text-sm text-muted-foreground ">Rated 4.9 by 1,200 attendees.</p>
<h4  className="text-base font-semibold text-foreground ">Refund policy</h4>
<p data-qa="D7" className="text-sm text-muted-foreground ">Refunds are free up to 48 hours before doors open.</p>
<p  className="text-sm text-muted-foreground ">After that we offer a credit note.</p>
</div>
</section>
<section aria-label="Included" className="rounded-2xl border border-border p-6 ">
<div className="grid grid-cols-1 gap-6 md:grid-cols-3"><div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Registration desk</h4>

<p  className="text-sm text-muted-foreground ">Self check-in from any phone.</p>
<p  className="text-sm text-muted-foreground ">Waitlists that fill themselves.</p>
<p data-qa="NEW8" className="text-sm text-muted-foreground ">Seating plans you can drag around.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Email reminders</h4>
<p  className="text-sm text-muted-foreground ">Goes out the day before.</p>
<p data-qa="NEW9" className="text-sm text-muted-foreground ">Sent in the guest’s own language.</p>
<p  className="text-sm text-muted-foreground ">Replies land in your inbox.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Live updates</h4>
<p  className="text-sm text-muted-foreground ">Push room changes in seconds.</p>

<p data-qa="D10n" className="text-sm text-muted-foreground ">Pause alerts once the event is over.</p>
<p  className="text-sm text-muted-foreground ">Works offline too.</p>
</div></div>
</section>
<section aria-label="Moves" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">Getting there</h3>
<p  className="text-sm text-muted-foreground ">Buses run every ten minutes.</p>
<p  className="text-sm text-muted-foreground ">Bike racks sit by the east door.</p>
<p data-qa="M1" className="text-sm text-muted-foreground ">Trains stop two streets away.</p>

<p  className="text-sm text-muted-foreground ">Taxis can wait on Mill Lane.</p>


<div className="rounded-xl border border-primary p-4"><div className="bg-muted/40 p-2"><p data-qa="M7" className="text-sm text-muted-foreground ">Step-free access on every floor.</p></div></div>
<p  className="text-sm text-muted-foreground ">Cloakroom open until midnight.</p>
<span data-qa="M8" className="text-sm font-semibold text-foreground">Lost property is kept for a month</span>
<p  className="text-sm text-muted-foreground ">Quiet room on the second floor.</p>
</div>
</section>
<section aria-label="Catering" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3 data-qa="M5b" className="text-xl font-semibold text-foreground ">Catering checklist</h3>
<p data-qa="X2b" className="text-sm text-muted-foreground ">Confirm the lunch menu</p>
<p  className="text-sm text-muted-foreground ">Count the dietary needs</p>
<p  className="text-sm text-muted-foreground ">Order the water</p>
</div>
</section>
<section aria-label="Venue" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3 data-qa="M5a" className="text-xl font-semibold text-foreground ">Venue checklist</h3>
<p data-qa="X2" className="text-sm text-muted-foreground ">Agree the room layout</p>
<p  className="text-sm text-muted-foreground ">Test the microphones</p>
<p  className="text-sm text-muted-foreground ">Print the signs</p>
</div>
</section>
<section aria-label="Agenda" className="rounded-2xl border border-border p-6 ">
<h3  className="text-xl font-semibold text-foreground ">Agenda</h3>
<ul className="mt-3 space-y-2">
<li data-qa="AG-d" className="flex gap-6 rounded-lg bg-muted/40 px-4 py-3 text-sm"><span data-qa="AGT-d" className="tabular-nums text-muted-foreground">14:00</span><span data-qa="AGN-d" className="font-medium text-foreground">Panel discussion</span></li>
<li data-qa="AG-b" className="flex gap-6 rounded-lg bg-muted/40 px-4 py-3 text-sm"><span data-qa="AGT-b" className="tabular-nums text-muted-foreground">10:00</span><span data-qa="AGN-b" className="font-medium text-foreground">Opening keynote</span></li>
<li data-qa="AG-e" className="flex gap-6 rounded-lg bg-muted/40 px-4 py-3 text-sm"><span data-qa="AGT-e" className="tabular-nums text-muted-foreground">16:00</span><span data-qa="AGN-e" className="font-medium text-foreground">Closing drinks</span></li>
<li data-qa="AG-a" className="flex gap-6 rounded-lg bg-muted/40 px-4 py-3 text-sm"><span data-qa="AGT-a" className="tabular-nums text-muted-foreground">09:00</span><span data-qa="AGN-a" className="font-medium text-foreground">Welcome coffee</span></li>
<li data-qa="AG-c" className="flex gap-6 rounded-lg bg-muted/40 px-4 py-3 text-sm"><span data-qa="AGT-c" className="tabular-nums text-muted-foreground">11:30</span><span data-qa="AGN-c" className="font-medium text-foreground">Hands-on workshop</span></li>
</ul>
</section>
<section aria-label="Travel" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">Before you travel</h3>
<p  className="text-sm text-muted-foreground ">Check the weather first.</p>
<p data-qa="M2" className="text-sm text-muted-foreground ">Free parking behind the main hall.</p>
<p  className="text-sm text-muted-foreground ">Pack a refillable bottle.</p>
<button type="button" data-testid="guide-save" data-qa="I7" className="rounded-lg border border-border px-4 py-2 text-sm">Keep this for tomorrow</button>
</div>
</section>
<section aria-label="Renames" className="rounded-2xl border border-border p-6 ">
<div className="grid grid-cols-1 gap-6 md:grid-cols-4"><div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Newsletter</h4>
<p data-qa="R1" className="text-sm text-muted-foreground ">Receive weekly updates by email</p>
<p  className="text-sm text-muted-foreground ">Unsubscribe whenever you like.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Teams</h4>
<p data-qa="R2" className="text-sm text-muted-foreground ">Seats for everyone at work</p>
<p  className="text-sm text-muted-foreground ">Billing stays on one invoice.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Support</h4>
<p data-qa="R3" className="text-sm text-muted-foreground ">Message us any time</p>
<p  className="text-sm text-muted-foreground ">Average reply in four minutes.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Community</h4>
<p data-qa="R3x" className="text-sm text-muted-foreground ">Message us any time</p>
<p  className="text-sm text-muted-foreground ">Join 9,000 hosts on the forum.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Discover</h4>
<p data-qa="R4" className="text-sm text-muted-foreground ">See what is on tonight</p>
<p  className="text-sm text-muted-foreground ">Filter by city or topic.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Browse</h4>
<p data-qa="R5" className="text-sm text-muted-foreground ">Browse all</p>
<p  className="text-sm text-muted-foreground ">New listings every Monday.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Accessibility</h4>
<p data-qa="R6" className="text-sm text-muted-foreground ">Every venue we list has been checked for ramps, lifts, hearing loops and clear signage by our own team twice a year.</p>
<p  className="text-sm text-muted-foreground ">Report a problem from the event page.</p>
</div>
<div className="flex flex-col items-start gap-3 ">
<h4  className="text-base font-semibold text-foreground ">Privacy</h4>
<p data-qa="R7" className="text-sm text-muted-foreground ">Your attendee data stays yours: delete it at any moment and it is wiped from every backup within thirty days.</p>
<p  className="text-sm text-muted-foreground ">Read the full policy online.</p>
</div></div>
</section>
<section aria-label="Pricing" className="rounded-2xl border border-border p-6 ">
<div className="grid grid-cols-3 gap-4"><div data-qa="PC-st" className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Starter</h4><span data-qa="PR-st" className="text-3xl font-bold text-foreground">$29</span><p  className="text-sm text-muted-foreground ">per month</p><p  className="text-sm text-muted-foreground ">For a single meetup</p></div>
<div data-qa="PC-tm" className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Team</h4><span data-qa="PR-tm" className="text-3xl font-bold text-foreground">$99</span><p  className="text-sm text-muted-foreground ">per month</p><p  className="text-sm text-muted-foreground ">For a yearly programme</p></div>
<div data-qa="PC-bs" className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Business</h4><span data-qa="PR-bs" className="text-3xl font-bold text-foreground">$199</span><p  className="text-sm text-muted-foreground ">per month</p><p  className="text-sm text-muted-foreground ">For several chapters</p></div></div>
</section>
<section aria-label="Combined" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">House rules</h3>

<p  className="text-sm text-muted-foreground ">Phones on silent please.</p>

<p data-qa="X3a" className="text-sm text-muted-foreground ">Eat only in the foyer</p>
<p data-qa="X3" className="text-sm text-muted-foreground ">Ask before you film</p>
<p data-qa="X3b" className="text-sm text-muted-foreground ">Leave quietly at night</p>
<p  className="text-sm text-muted-foreground ">Follow the code of conduct.</p>

<p  className="text-sm text-muted-foreground ">Smoking area by the gate.</p>
<p data-qa="X4" className="text-sm text-muted-foreground !text-lg !font-bold !text-primary">Dogs are allowed on a lead.</p>
<p data-qa="X1b" className="text-sm text-muted-foreground ">Wear your name tag at all times</p>
</div>
</section>
<section aria-label="Resources" className="rounded-2xl border border-border p-6 ">
<div className="grid grid-cols-2 gap-4 md:grid-cols-4"><div className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Hosting guide</h4><p  className="text-sm text-muted-foreground ">Ten tips for first-time hosts.</p><div className="mt-3"><button type="button" data-qa="LM-a"  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Learn more</button></div></div>
<div className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Budget sheet</h4><p  className="text-sm text-muted-foreground ">A template that adds itself up.</p><div className="mt-3"><button type="button" data-qa="LM-c"  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Learn more</button></div></div>
<div className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Safety plan</h4><p  className="text-sm text-muted-foreground ">What to do if things go wrong.</p><div className="mt-3"><button type="button" data-qa="LM-d"  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Learn more</button></div></div></div>
</section>
<section aria-label="Venues" className="rounded-2xl border border-border p-6 ">
<div className="grid grid-cols-3 gap-4"><div className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Pier Nine</h4><p  className="text-sm text-muted-foreground ">Seats 250 people</p><div className="mt-3"><button type="button" data-qa="GD-c"  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Get directions</button></div></div>
<div className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">Mill Hall</h4><p  className="text-sm text-muted-foreground ">Seats 400 people</p><div className="mt-3"><button type="button" data-qa="GD-a"  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Get directions</button></div></div>
<div className="rounded-xl bg-muted/40 p-5"><h4  className="text-base font-semibold text-foreground ">The Glasshouse</h4><p  className="text-sm text-muted-foreground ">Seats 120 people</p><div className="mt-3"><button type="button" data-qa="GD-b"  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Get directions</button></div></div></div>
</section>
<section aria-label="Perks" className="rounded-2xl border border-border p-6 ">
<ul className="space-y-3"><li className="flex items-center gap-3 text-sm text-foreground"><Star data-qa="IC-a" className="h-6 w-6 text-primary" /><span>Wifi in every room</span></li>
<li className="flex items-center gap-3 text-sm text-foreground"><Star data-qa="IC-c" className="h-6 w-6 text-primary" /><span>Recording included</span></li>
<li className="flex items-center gap-3 text-sm text-foreground"><Star data-qa="IC-d" className="h-6 w-6 text-primary" /><span>Childcare on site</span></li></ul>
</section>
<section aria-label="Table" className="rounded-2xl border border-border p-6 ">
<table className="w-full text-left text-sm"><tbody><tr className="border-b border-border"><td className="py-2">Name badges</td><td data-qa="TB-a" className="py-2">Included</td></tr>
<tr className="border-b border-border"><td className="py-2">Stage lights</td><td data-qa="TB-d" className="py-2">Included</td></tr>
<tr className="border-b border-border"><td className="py-2">Photo wall</td><td data-qa="TB-c" className="py-2">Included</td></tr></tbody></table>
</section>
<section aria-label="Media" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">Gallery and search</h3>
<div className="flex gap-4"><img data-qa="I1" src={eventStartup} alt="Main hall" className="h-32 w-56 rounded-xl object-cover" /></div>
<div className="flex items-center gap-3"><button type="button" data-qa="I4b"  className="flex h-10 w-10 items-center justify-center rounded-full border border-border"><PieChart className="h-4 w-4" /></button><button type="button" data-qa="I4"  className="flex h-10 w-10 items-center justify-center rounded-full border border-border"><Zap className="h-4 w-4" /></button><button type="button" data-qa="I3" aria-label="Open extensions" className="flex h-10 w-10 items-center justify-center rounded-full border border-border"><Puzzle className="h-4 w-4" /></button></div>
<input data-qa="I5" placeholder="Search by city, host or topic" className="h-10 w-72 rounded-lg border border-border px-3 text-sm" />
<img data-qa="I2" src={eventHackathon} alt="" className="h-32 w-56 rounded-xl object-cover" />
<div data-qa="I6" className="w-full rounded-xl bg-primary/5 p-8"><h4  className="text-base font-semibold text-foreground ">Accessibility tour</h4><p  className="text-sm text-muted-foreground ">Meet at the west stairs.</p><p  className="text-sm text-muted-foreground ">Runs at two.</p><p  className="text-sm text-muted-foreground ">Free for everyone.</p></div>


<p  className="text-sm text-muted-foreground ">Pictures by local volunteers.</p>
</div>
</section>
<section aria-label="Style" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">Look and feel</h3>
<p data-qa="S1" className="text-sm text-muted-foreground !text-primary !font-semibold">Colours follow your brand.</p>
<p data-qa="S2" className="text-sm text-muted-foreground !text-2xl !py-8 !px-6 bg-muted">Spacing adapts to content.</p>
<p data-qa="S3" className="text-sm text-muted-foreground hidden lg:block">Only shown on wide screens.</p>
<p data-qa="S4" className="text-sm text-muted-foreground hidden">Shown before the launch.</p>
<p  className="text-sm text-muted-foreground ">Themes switch at sunset.</p>
</div>
</section>
<section aria-label="Second" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3 data-qa="W0" className="text-xl font-semibold text-foreground ">After the event</h3>
<p data-qa="W1" className="text-sm text-muted-foreground ">Post a short survey</p>
<p  className="text-sm text-muted-foreground ">Archive the guest list.</p>

<p  className="text-sm text-muted-foreground ">Pay the last invoices.</p>

<p  className="text-sm text-muted-foreground ">Book next year’s venue.</p>
<p  className="text-sm text-muted-foreground ">Thank the volunteers.</p>
<p data-qa="W3" className="text-sm text-muted-foreground ">Return the hired chairs.</p>
</div>
</section>
<section aria-label="Dialog" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">See it in action</h3>
<Dialog><DialogTrigger asChild><button type="button" data-qa="G0" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Book a demo</button></DialogTrigger><DialogContent><DialogTitle data-qa="G1">Pick a time for your demo</DialogTitle><p data-qa="G2" className="text-sm text-muted-foreground ">Our team rings you at the time you pick.</p><p  className="text-sm text-muted-foreground ">Calls take fifteen minutes.</p><button type="button"   className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Confirm the slot</button></DialogContent></Dialog>
</div>
</section>
<section aria-label="Gallery" className="rounded-2xl border border-border p-6 ">
<h3 data-qa="U0" className="text-xl font-semibold text-foreground ">Inside the product</h3><div className="mt-4 flex gap-4"><img data-qa="U3" src={shotIntegrations} alt="" className="h-28 w-44 rounded-xl object-cover" /><img data-qa="U1" src={shotPages} alt="" className="h-28 w-44 rounded-xl object-cover" /></div>
</section>
<section aria-label="Queue" className="rounded-2xl border border-border p-6 ">
<h3  className="text-xl font-semibold text-foreground ">Order of the day</h3><ol className="mt-3 space-y-2"><li className="flex items-center gap-3 text-sm"><span data-qa="EQN-new" className="w-6 font-bold text-primary">1</span><span data-qa="EQT-new" className="text-foreground">Unlock the doors</span></li>
<li className="flex items-center gap-3 text-sm"><span data-qa="EQN-a" className="w-6 font-bold text-primary">2</span><span data-qa="EQT-a" className="text-foreground">Check in guests</span></li>
<li className="flex items-center gap-3 text-sm"><span data-qa="EQN-b" className="w-6 font-bold text-primary">3</span><span data-qa="EQT-b" className="text-foreground">Hand out badges</span></li>
<li className="flex items-center gap-3 text-sm"><span data-qa="EQN-c" className="w-6 font-bold text-primary">4</span><span data-qa="EQT-c" className="text-foreground">Open the stage</span></li></ol>
</section>
<section aria-label="Stats" className="rounded-2xl border border-border p-6 ">
<h3  className="text-xl font-semibold text-foreground ">In numbers</h3><div className="mt-3 grid grid-cols-3 gap-4"><div  className="rounded-xl bg-muted/40 p-4"><span data-qa="ES-r" className="text-2xl font-bold text-foreground">8</span><p  className="text-sm text-muted-foreground ">Rooms</p></div>
<div  className="rounded-xl bg-muted/40 p-4"><span data-qa="ES-h" className="text-2xl font-bold text-foreground">12</span><p  className="text-sm text-muted-foreground ">Hosts</p></div>
<div  className="rounded-xl bg-muted/40 p-4"><span data-qa="ES-p" className="text-2xl font-bold text-foreground">15</span><p  className="text-sm text-muted-foreground ">Partners</p></div></div>
</section>
<section aria-label="Duplicate" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<p data-qa="ED1copy" className="text-sm text-muted-foreground ">Save your seat today.</p>
<h3  className="text-xl font-semibold text-foreground ">Last call</h3>
<p data-qa="ED1" className="text-sm text-muted-foreground ">Save your seat today.</p>
<p  className="text-sm text-muted-foreground ">Seats go quickly.</p>
<p data-qa="EM12" className="text-sm text-muted-foreground ">Gates open early and tea is free.</p>
<p  className="text-sm text-muted-foreground ">Bring a warm coat.</p>
<p data-qa="EC1" className="text-sm text-muted-foreground ">Read the full guide.</p>
<a href="#write" data-qa="ET1" className="text-sm font-semibold text-primary">Write to us</a>
</div>
</section>
<section aria-label="Plans" className="rounded-2xl border border-border p-6 ">
<h3  className="text-xl font-semibold text-foreground ">Pick a plan</h3><div className="mt-3 grid grid-cols-3 gap-4"><div  className="rounded-xl bg-muted/40 p-4"><h4  className="text-base font-semibold text-foreground ">Basic</h4><p data-qa="EP-a" className="text-sm text-muted-foreground ">Free setup call</p></div>
<div  className="rounded-xl bg-muted/40 p-4"><h4  className="text-base font-semibold text-foreground ">Max</h4><p data-qa="EP-c" className="text-sm text-muted-foreground ">Free setup call</p></div></div>
</section>
<section aria-label="Equipment" className="rounded-2xl border border-border p-6 ">
<table className="w-full text-left text-sm"><tbody><tr className="border-b border-border"><td className="py-2">Dance floor</td><td data-qa="EY-b" className="py-2">No</td></tr>
<tr className="border-b border-border"><td className="py-2">Bar</td><td data-qa="EY-c" className="py-2">No</td></tr>
<tr className="border-b border-border"><td className="py-2">Projector</td><td data-qa="EY-a" className="py-2">Yes</td></tr></tbody></table>
</section>
<section aria-label="Mixed" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">Bits and pieces</h3>

<button type="button" className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm"><Zap data-qa="EBi" className="h-5 w-5 text-primary" /><span>Keep for later</span></button>
<p data-qa="EL1" className="text-sm text-muted-foreground ">料金プランを確認</p>
<p data-qa="EL2" className="text-sm text-muted-foreground ">受付は九時から</p>
<p data-qa="EE" className="text-sm text-muted-foreground ">🎉</p>

<p  className="text-sm text-muted-foreground ">Tell a friend.</p>
<button type="button" data-qa="EO2" className="rounded border border-border px-3 py-1 text-sm">OK</button>
</div>
</section>
<section aria-label="Crew" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">Who helps out</h3>
<div data-qa="EK" className="rounded-xl bg-muted/40 p-4"><h4 data-qa="EKt" className="text-base font-semibold text-foreground ">Volunteer crew</h4><p  className="text-sm text-muted-foreground ">Two shifts a day</p><p  className="text-sm text-muted-foreground ">Lunch and dinner are on us</p><p  className="text-sm text-muted-foreground ">Black shirts please</p></div>
<p  className="text-sm text-muted-foreground ">Ask at the desk.</p>
</div>
</section>
<section aria-label="Menu" className="rounded-2xl border border-border p-6 ">
<div className="flex flex-col items-start gap-3 ">
<h3  className="text-xl font-semibold text-foreground ">More choices</h3>
<DropdownMenu><DropdownMenuTrigger asChild><button type="button" data-qa="MN0" className="rounded-lg border border-border px-4 py-2 text-sm">More actions</button></DropdownMenuTrigger><DropdownMenuContent align="start"><DropdownMenuItem data-qa="MN1">Make a copy</DropdownMenuItem><DropdownMenuItem data-qa="MN3">Archive event</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
</div>
</section>
<p data-qa="M4" className="text-sm text-muted-foreground ">Questions? Write to the organisers.</p>
</div>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo size="md" />
          <p className="text-sm text-muted-foreground">© 2026 eventspark. All rights reserved.</p>
        </div>
      </footer>

      {/* Dev picker */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-[9999]">
        <button
          onClick={() => setDevOpen(!devOpen)}
          className="mx-auto flex items-center gap-1.5 bg-foreground text-background text-xs font-medium px-4 py-1.5 rounded-t-lg shadow-lg"
        >
          🎨 Dev tools {devOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>
        {devOpen && (
          <div className="bg-card border border-border rounded-t-xl shadow-2xl p-4 w-[340px] space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Title font weight</label>
              <select
                value={titleWeight}
                onChange={(e) => setTitleWeight(Number(e.target.value))}
                className="w-full text-sm bg-background border border-input rounded-lg px-3 py-2 text-foreground"
              >
                {fontWeightOptions.map((f) => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Bento colour style</label>
              <div className="flex gap-1.5">
                {bentoPresets.map((preset, idx) => (
                  <button
                    key={preset.label}
                    onClick={() => setBentoStyle(idx)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${bentoStyle === idx ? "bg-primary text-primary-foreground border-primary" : "bg-background border-input text-foreground hover:bg-muted"}`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-medium text-muted-foreground">Confetti visible</span>
              <input type="checkbox" checked={confettiCount > 0} onChange={(e) => setConfettiCount(e.target.checked ? 6 : 0)} className="accent-primary w-4 h-4" />
            </label>
            <div className="border-t border-border pt-3 space-y-2">
              <label className="text-xs font-medium text-muted-foreground block">Confetti</label>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Size</span>
                  <span className="text-[11px] text-muted-foreground w-8 text-right">{confettiSize.toFixed(1)}</span>
                </div>
                <input type="range" min="0.3" max="2.5" step="0.1" value={confettiSize} onChange={(e) => setConfettiSize(Number(e.target.value))} className="w-full h-1.5 accent-primary" />
                
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Boldness</span>
                  <span className="text-[11px] text-muted-foreground w-8 text-right">{Math.round(confettiOpacity * 100)}%</span>
                </div>
                <input type="range" min="0.1" max="1" step="0.05" value={confettiOpacity} onChange={(e) => setConfettiOpacity(Number(e.target.value))} className="w-full h-1.5 accent-primary" />
                
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Amount</span>
                  <span className="text-[11px] text-muted-foreground w-8 text-right">{confettiCount}</span>
                </div>
                <input type="range" min="1" max="8" step="1" value={confettiCount} onChange={(e) => setConfettiCount(Number(e.target.value))} className="w-full h-1.5 accent-primary" />
                
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">Spread</span>
                  <span className="text-[11px] text-muted-foreground w-8 text-right">{confettiSpread.toFixed(1)}</span>
                </div>
                <input type="range" min="0.5" max="2" step="0.1" value={confettiSpread} onChange={(e) => setConfettiSpread(Number(e.target.value))} className="w-full h-1.5 accent-primary" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Landing;
