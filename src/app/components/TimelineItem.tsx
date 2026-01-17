
import { motion } from "motion/react";
import { 
  GraduationCap, 
  HeartCrack, 
  Briefcase, 
  Plane, 
  Heart, 
  Building2, 
  Home, 
  DoorClosed, 
  Frown, 
  Compass,
  MapPin,
  Calendar,
  Rocket
} from "lucide-react";
import { TimelineEvent } from "../data/timeline";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { useLanguage } from "../context/LanguageContext";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  HeartCrack,
  Briefcase,
  Plane,
  Heart,
  Building2,
  Home,
  DoorClosed,
  Frown,
  Compass,
  Rocket
};

// Refined Palette for "French Navy" Theme
const categoryColorMap: Record<string, string> = {
  Education: "bg-indigo-50 text-indigo-900 border-indigo-100",
  Work: "bg-slate-50 text-slate-900 border-slate-200",
  Love: "bg-rose-50 text-rose-900 border-rose-100",
  Life: "bg-emerald-50 text-emerald-900 border-emerald-100"
};

const categoryDotMap: Record<string, string> = {
  Education: "bg-indigo-600",
  Work: "bg-slate-600",
  Love: "bg-rose-600",
  Life: "bg-emerald-600"
};

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

export function TimelineItem({ event, index }: TimelineItemProps) {
  const { t } = useLanguage();
  const Icon = event.icon && iconMap[event.icon] ? iconMap[event.icon] : Briefcase;
  
  // Logic: "Love" events (Emotional) forced to Right.
  const isCardOnLeft = event.category === 'Love' ? false : index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      className={`relative flex items-center justify-between md:justify-center w-full mb-16`}
    >
      <div className={`
        flex w-full md:grid md:grid-cols-[1fr_auto_1fr] md:gap-12 items-center
      `}>
        
        {/* LEFT SLOT (Desktop) */}
        <div className={`hidden md:flex justify-end ${isCardOnLeft ? 'order-1' : 'order-3'}`}>
          {isCardOnLeft ? (
             <EventCard event={event} t={t} Icon={Icon} />
          ) : (
             <DateLabel event={event} align="right" />
          )}
        </div>

        {/* CENTER LINE (Desktop & Mobile) */}
        <div className="absolute left-6 md:relative md:left-auto md:order-2 flex flex-col items-center h-full self-stretch">
           {/* The vertical line */}
           <div className="absolute top-0 bottom-0 w-px bg-border -z-10 md:static md:h-full"></div>
           
           {/* The Dot */}
           <div className="sticky top-1/2 md:static z-10 w-8 h-8 rounded-full bg-background border border-muted flex items-center justify-center shadow-sm my-auto">
              <div className={`w-2 h-2 rounded-full ${categoryDotMap[event.category]}`} />
           </div>
        </div>

        {/* RIGHT SLOT (Desktop) */}
        <div className={`w-full pl-20 md:pl-0 md:flex md:justify-start ${isCardOnLeft ? 'order-3' : 'order-1'}`}>
           <div className="md:hidden">
              <div className="mb-4">
                 <DateLabel event={event} align="left" isMobile />
              </div>
              <EventCard event={event} t={t} Icon={Icon} />
           </div>

           <div className="hidden md:block w-full">
             {isCardOnLeft ? (
                <DateLabel event={event} align="left" />
             ) : (
                <EventCard event={event} t={t} Icon={Icon} />
             )}
           </div>
        </div>

      </div>
    </motion.div>
  );
}

// Sub-components

function DateLabel({ event, align, isMobile }: { event: TimelineEvent, align: 'left' | 'right', isMobile?: boolean }) {
  return (
    <div className={`flex flex-col ${align === 'left' ? 'items-start' : 'items-end'} ${isMobile ? 'items-start' : ''}`}>
      <span className="text-3xl font-serif font-medium text-muted-foreground/30 leading-none">
        {event.year}
      </span>
      {event.month && (
        <span className="text-xs font-bold text-primary/60 uppercase tracking-widest mt-2 border-b border-primary/20 pb-1">
          {event.month}
        </span>
      )}
    </div>
  );
}

function EventCard({ event, t, Icon }: { event: TimelineEvent, t: any, Icon: any }) {
  return (
    <Card className="w-full relative group hover:shadow-lg transition-all duration-500 border-border bg-card overflow-hidden rounded-lg">
      <div className={`h-0.5 w-full ${categoryDotMap[event.category]} opacity-50`}></div>
      
      <CardHeader className="pb-4 pt-6 px-8">
        <div className="flex justify-between items-start mb-4">
          <Badge variant="outline" className={`transition-colors font-sans rounded-sm px-2 py-0.5 text-[10px] uppercase tracking-wider ${categoryColorMap[event.category]}`}>
            {t(`cat.${event.category}`)}
          </Badge>
          <div className="p-2 rounded-full bg-muted/50 group-hover:bg-muted transition-colors text-muted-foreground">
            <Icon className="w-4 h-4" />
          </div>
        </div>
        <CardTitle className="text-xl md:text-2xl font-serif font-medium text-primary leading-tight">
          {t(`event.${event.id}.title`)}
        </CardTitle>
        <div className="flex flex-wrap items-center text-xs text-muted-foreground mt-3 gap-3">
          {event.location && (
            <div className="flex items-center font-sans">
              <MapPin className="w-3 h-3 mr-1 opacity-70" />
              {event.location}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="px-8 pb-8 pt-0">
        <p className="text-sm md:text-base text-muted-foreground leading-loose font-sans">
          {t(`event.${event.id}.desc`)}
        </p>
      </CardContent>
    </Card>
  );
}
