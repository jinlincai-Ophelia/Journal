
import { useState, useEffect, useRef } from "react";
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
  Rocket,
  Plus,
  Pencil,
  Trash2
} from "lucide-react";
import { timelineData, TimelineEvent, Category } from "../data/timeline";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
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
  MapPin,
  Calendar,
  Rocket
};

// Refined Palette for "French Navy" Theme - Muted & Elegant
const categoryColorMap: Record<string, string> = {
  Education: "bg-slate-50 text-slate-800 border-slate-100",
  Work: "bg-gray-50 text-gray-800 border-gray-100",
  Love: "bg-rose-50 text-rose-900 border-rose-100",
  Life: "bg-stone-50 text-stone-800 border-stone-100"
};

const categoryDotMap: Record<string, string> = {
  Education: "bg-slate-600",
  Work: "bg-gray-600",
  Love: "bg-rose-800", // Deep muted rose, not bright red
  Life: "bg-stone-600"
};

export function Timeline() {
  const { t } = useLanguage();
  
  // State for events
  const [events, setEvents] = useState<TimelineEvent[]>(() => {
    if (typeof window !== 'undefined') {
       const saved = localStorage.getItem('timelineEvents');
       if (saved) {
           try {
               return JSON.parse(saved);
           } catch (e) { console.error("Failed to parse timelineEvents", e); }
       }
    }
    return timelineData;
  });

  // State for Dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<TimelineEvent | null>(null);
  const [formData, setFormData] = useState<Partial<TimelineEvent>>({});

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('timelineEvents', JSON.stringify(events));
  }, [events]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const handleAddClick = () => {
    setEditingEvent(null);
    setFormData({
      id: Date.now().toString(),
      year: '2026',
      month: '',
      title: '',
      description: '',
      category: 'Life',
      sentiment: 'neutral',
      location: '',
      icon: 'Compass'
    });
    setIsDialogOpen(true);
  };

  const handleEditClick = (event: TimelineEvent) => {
    setEditingEvent(event);
    setFormData({ ...event });
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (id: string) => {
     if (confirm('Are you sure you want to delete this memory?')) {
        setEvents(prev => prev.filter(e => e.id !== id));
     }
  };

  const handleSave = () => {
    if (!formData.title || !formData.year) return;
    
    if (editingEvent) {
      // Update
      setEvents(prev => prev.map(e => e.id === editingEvent.id ? { ...e, ...formData } as TimelineEvent : e));
    } else {
      // Create
      setEvents(prev => {
        const newEvents = [...prev, formData as TimelineEvent];
        // Optional: you might want to sort by date here
        return newEvents;
      });
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="relative w-full bg-background/50 border-y border-border/40 backdrop-blur-sm">
       {/* Background Grid/Paper Texture could go here */}
       
       <div className="container mx-auto px-4 py-8 flex items-center justify-between">
         <div>
            <h2 className="text-3xl font-serif font-bold text-primary mb-2 text-center md:text-left">
              The Journey
            </h2>
            <p className="text-muted-foreground font-sans text-sm mb-0 text-center md:text-left max-w-2xl">
              A chronicle of highs and lows. The path wasn't a straight line, but a wave.
            </p>
         </div>
         <Button onClick={handleAddClick} size="sm" className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
         </Button>
         <Button onClick={handleAddClick} size="icon" className="md:hidden bg-primary text-primary-foreground">
            <Plus className="w-4 h-4" />
         </Button>
       </div>

       <div ref={scrollRef} className="w-full overflow-x-auto pb-16 pt-8 px-4 md:px-12 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-track]:bg-slate-100">
          <div className="min-w-max h-[500px] relative flex items-center px-20">
            {/* Central Axis */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-primary/20 z-0">
               {/* Arrow at the end */}
               <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 border-t-2 border-r-2 border-primary/20 rotate-45" />
            </div>

            {events.map((event, index) => (
               <TimelineNode 
                  key={event.id} 
                  event={event} 
                  index={index} 
                  t={t} 
                  onEdit={() => handleEditClick(event)}
                  onDelete={() => handleDeleteClick(event.id)}
               />
            ))}
            
            {/* Future/End Marker */}
            <div className="ml-20 flex flex-col items-center opacity-50">
               <span className="text-4xl font-serif text-primary">2027</span>
               <div className="w-px h-8 bg-primary/20 mt-2"></div>
            </div>
          </div>
       </div>

       {/* Edit/Add Dialog */}
       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-md">
             <DialogHeader>
                <DialogTitle>{editingEvent ? 'Edit Memory' : 'New Memory'}</DialogTitle>
                <DialogDescription>
                   {editingEvent ? 'Update the details of this moment.' : 'Add a new moment to your timeline.'}
                </DialogDescription>
             </DialogHeader>
             
             <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                   <div className="grid gap-2">
                      <Label htmlFor="year">Year</Label>
                      <Input 
                        id="year" 
                        value={formData.year || ''} 
                        onChange={e => setFormData(prev => ({ ...prev, year: e.target.value }))}
                      />
                   </div>
                   <div className="grid gap-2">
                      <Label htmlFor="month">Month (Optional)</Label>
                      <Input 
                        id="month" 
                        value={formData.month || ''} 
                        onChange={e => setFormData(prev => ({ ...prev, month: e.target.value }))}
                      />
                   </div>
                </div>

                <div className="grid gap-2">
                   <Label htmlFor="title">Title</Label>
                   <Input 
                      id="title" 
                      value={formData.title || ''} 
                      onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                   />
                </div>

                <div className="grid gap-2">
                   <Label htmlFor="description">Description</Label>
                   <Textarea 
                      id="description" 
                      value={formData.description || ''} 
                      onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                   />
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="grid gap-2">
                      <Label>Category</Label>
                      <Select 
                        value={formData.category} 
                        onValueChange={(val: Category) => setFormData(prev => ({ ...prev, category: val }))}
                      >
                         <SelectTrigger>
                            <SelectValue placeholder="Select" />
                         </SelectTrigger>
                         <SelectContent>
                            <SelectItem value="Education">Education</SelectItem>
                            <SelectItem value="Work">Work</SelectItem>
                            <SelectItem value="Love">Love</SelectItem>
                            <SelectItem value="Life">Life</SelectItem>
                         </SelectContent>
                      </Select>
                   </div>
                   <div className="grid gap-2">
                      <Label>Sentiment</Label>
                      <Select 
                        value={formData.sentiment} 
                        onValueChange={(val: any) => setFormData(prev => ({ ...prev, sentiment: val }))}
                      >
                         <SelectTrigger>
                            <SelectValue placeholder="Select" />
                         </SelectTrigger>
                         <SelectContent>
                            <SelectItem value="positive">Positive (Up)</SelectItem>
                            <SelectItem value="negative">Negative (Down)</SelectItem>
                            <SelectItem value="neutral">Neutral (Up)</SelectItem>
                         </SelectContent>
                      </Select>
                   </div>
                </div>
                 
                 <div className="grid gap-2">
                    <Label htmlFor="location">Location</Label>
                    <Input 
                        id="location" 
                        value={formData.location || ''} 
                        onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    />
                 </div>
             </div>

             <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave}>Save</Button>
             </DialogFooter>
          </DialogContent>
       </Dialog>
    </div>
  );
}

function TimelineNode({ 
  event, 
  index, 
  t,
  onEdit,
  onDelete
}: { 
  event: TimelineEvent, 
  index: number, 
  t: (key: string) => string,
  onEdit: () => void,
  onDelete: () => void
}) {
  const Icon = event.icon && iconMap[event.icon] ? iconMap[event.icon] : Briefcase;
  
  // Determine Position
  // Positive/Neutral -> Up (Bottom of Top Half)
  // Negative -> Down (Top of Bottom Half)
  const isUp = event.sentiment !== 'negative';
  
  // Random staggered height for "Natural" feel
  // We can use the ID or index to slightly vary the distance from the center line
  // to avoid a rigid look.
  const distance = isUp ? 'pb-12 md:pb-20' : 'pt-12 md:pt-20';
  
  // Translation Fallback
  const translatedTitle = t(`event.${event.id}.title`);
  const displayTitle = translatedTitle.startsWith("event.") ? event.title : translatedTitle;

  const translatedDesc = t(`event.${event.id}.desc`);
  const displayDesc = translatedDesc.startsWith("event.") ? event.description : translatedDesc;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative w-[320px] h-full flex flex-col items-center justify-center mx-4 group shrink-0`}
    >
      {/* Connector Line (Stem) */}
      <div className={`absolute left-1/2 -translate-x-1/2 w-px border-l border-dashed border-primary/30 z-0
        ${isUp ? 'bottom-1/2 top-auto h-[100px] origin-bottom' : 'top-1/2 bottom-auto h-[100px] origin-top'}
        group-hover:border-primary/60 transition-colors duration-300
      `} 
      style={{ height: '50%' }} // Extends to center
      />

      {/* The Node Dot on the Axis */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 
        w-3 h-3 rounded-full border border-background shadow-sm
        ${categoryDotMap[event.category]}
        group-hover:scale-150 transition-transform duration-300
      `} />

      {/* The Content Card */}
      <div className={`relative z-20 w-full ${isUp ? 'mb-auto' : 'mt-auto'}`}>
         <Card className="w-full hover:shadow-xl transition-all duration-300 border-border bg-card group/card relative">
            
            {/* Action Buttons (Visible on Hover) */}
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity z-30">
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onEdit}>
                    <Pencil className="w-3 h-3 text-muted-foreground" />
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-red-50 hover:text-red-500" onClick={onDelete}>
                    <Trash2 className="w-3 h-3" />
                </Button>
            </div>

            {/* Top Color Bar */}
            <div className={`h-1 w-full ${categoryDotMap[event.category]} opacity-80`} />
            
            <CardHeader className="pb-3 pt-4 px-5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-bold font-serif text-muted-foreground/50">
                   {event.year} <span className="text-[10px] font-sans font-normal opacity-70 ml-1">{event.month}</span>
                </span>
                <Icon className="w-4 h-4 text-muted-foreground/70" />
              </div>
              
              <CardTitle className="text-lg font-bold font-serif text-primary leading-tight line-clamp-2">
                {displayTitle}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="px-5 pb-5 pt-0">
               <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {displayDesc}
               </p>
               <div className="mt-3 flex items-center justify-between">
                  <Badge variant="secondary" className="text-[10px] h-5 px-1.5 font-normal bg-muted text-muted-foreground">
                    {t(`cat.${event.category}`)}
                  </Badge>
                  {event.location && (
                     <div className="flex items-center text-[10px] text-muted-foreground/60">
                        <MapPin className="w-3 h-3 mr-0.5" />
                        {event.location}
                     </div>
                  )}
               </div>
            </CardContent>
         </Card>
      </div>
    </motion.div>
  );
}
