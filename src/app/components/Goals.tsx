
import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Palette, 
  Coffee,
  BookOpen, 
  Instagram, 
  Trophy,  
  Star, 
  Sparkles, 
  Pen, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Trash2,
  Activity,
  CheckCircle2,
  Calendar as CalendarIcon,
  Sprout,
  MoreHorizontal,
  Pencil,
  Lightbulb,
  ListTodo,
  Repeat,
  History,
  MapPin,
  Plane,
  Globe,
  Video
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

// --- Types ---
type DailyLog = {
  french: boolean;
  content: string;
  mood?: string;
};

type DailyLogs = Record<string, DailyLog>;

type CustomAchievement = {
  id: string;
  title: string;
  completed: boolean;
};

type Takeaway = {
  id: string;
  category: string;
  content: string;
};

type IdeaItem = {
    id: string;
    content: string;
    completed?: boolean;
};

type Habit = {
    id: string;
    title: string;
    count: number;
    history: string[]; // ISO date strings 'YYYY-MM-DD'
};

type SelfCareReminder = {
    zh: string;
    en: string;
};

type TrackerItem = {
    completed: boolean;
    note?: string;
};

type TravelPlace = {
    id: string;
    name: string;
    visited: boolean;
    date?: string;
    notes?: string;
};

// --- Components ---

function CompactCalendar({ 
  logs, 
  onDateClick,
  currentMonth,
  setCurrentMonth
}: { 
  logs: DailyLogs, 
  onDateClick: (date: string) => void,
  currentMonth: number,
  setCurrentMonth: React.Dispatch<React.SetStateAction<number>>
}) {
  const { t } = useLanguage();

  const handlePrev = () => setCurrentMonth(prev => Math.max(0, prev - 1));
  const handleNext = () => setCurrentMonth(prev => Math.min(11, prev + 1));

  const daysInMonth = new Date(2026, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(2026, currentMonth, 1).getDay(); // 0 = Sun
  
  const emptySlots = Array.from({ length: firstDayOfWeek }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="w-full">
      {/* Compact Header */}
      <div className="flex items-center justify-between mb-4">
         <div className="flex items-center space-x-2">
            <h4 className="text-base font-bold text-indigo-950 dark:text-white uppercase tracking-wider">
                {t(`month.${currentMonth}`)}
            </h4>
            <span className="text-xs text-slate-400 font-mono">2026</span>
         </div>

         <div className="flex items-center space-x-1">
             <Button 
                variant="ghost" 
                size="icon" 
                onClick={handlePrev} 
                disabled={currentMonth === 0}
                className="h-6 w-6 text-slate-400 hover:text-indigo-900 dark:hover:text-indigo-300"
             >
                <ChevronLeft className="w-4 h-4" />
             </Button>
             <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleNext} 
                disabled={currentMonth === 11}
                className="h-6 w-6 text-slate-400 hover:text-indigo-900 dark:hover:text-indigo-300"
             >
                <ChevronRight className="w-4 h-4" />
             </Button>
         </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
        {['S','M','T','W','T','F','S'].map((d, i) => (
            <span key={`${d}-${i}`} className="text-[10px] font-bold text-slate-300 dark:text-slate-600">{d}</span>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1.5">
        {emptySlots.map((_, i) => <div key={`empty-${i}`} />)}
        
        {days.map(day => {
          const dateStr = `2026-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const log = logs[dateStr];
          const isFrench = log?.french;
          const hasContent = log?.content && log.content.trim().length > 0;
          
          return (
            <button
              key={dateStr}
              onClick={() => onDateClick(dateStr)}
              className={`aspect-square relative text-xs rounded-[4px] flex items-center justify-center transition-all duration-200 ${
                hasContent || isFrench
                  ? 'bg-indigo-900 text-white font-medium shadow-sm' 
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'
              }`}
            >
              {day}
              {isFrench && (
                <div className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-amber-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MiniTracker({ 
  total, 
  completed, 
  items, 
  onToggle, 
  onItemClick,
  onTimelineClick,
  activeColorClass,
  label,
  icon: Icon
}: { 
  total: number, 
  completed: number, 
  items: TrackerItem[], 
  onToggle: (index: number) => void,
  onItemClick?: (index: number) => void,
  onTimelineClick?: () => void,
  activeColorClass: string,
  label: string,
  icon: React.ComponentType<{ className?: string }>
}) {
  const hasNotes = items.some(item => item.note && item.note.trim().length > 0);

  return (
    <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-3">
             <div className="flex items-center space-x-2">
                 <Icon className="w-4 h-4 text-slate-400" />
                 <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
             </div>
             <div className="flex items-center gap-2">
                 {onTimelineClick && hasNotes && (
                     <Button
                         size="icon"
                         variant="ghost"
                         onClick={onTimelineClick}
                         className="h-6 w-6 text-slate-400 hover:text-amber-600 hover:bg-amber-50"
                         title="View notes timeline"
                     >
                         <History className="w-3.5 h-3.5" />
                     </Button>
                 )}
                 <span className="text-xs font-mono text-slate-400">{completed}/{total}</span>
             </div>
        </div>
        <div className="flex-1 overflow-y-auto max-h-[120px] custom-scrollbar p-0.5">
            <div className="flex flex-wrap gap-[3px]">
                {items.map((item, index) => (
                    <button
                        key={index}
                        onClick={(e) => {
                            if (onItemClick) {
                                onItemClick(index);
                            } else {
                                onToggle(index);
                            }
                        }}
                        onContextMenu={(e) => {
                            if (onItemClick) {
                                e.preventDefault();
                                onToggle(index);
                            }
                        }}
                        title={item.note ? `#${index + 1}: ${item.note.substring(0, 50)}${item.note.length > 50 ? '...' : ''}` : `#${index + 1} (点击记录心得)`}
                        className={`w-2.5 h-2.5 rounded-[1px] flex-shrink-0 transition-all relative ${
                            item.note
                            ? activeColorClass + ' ring-1 ring-amber-400 shadow-sm'
                            : item.completed 
                            ? activeColorClass + ' opacity-50'
                            : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                    >
                        {item.note && (
                            <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 border border-white dark:border-slate-900 animate-pulse" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    </div>
  );
}

// --- Habit Calendar Component ---
function HabitCalendar({ history, onToggleDate }: { history: string[], onToggleDate?: (date: string) => void }) {
  const [baseDate, setBaseDate] = useState(new Date());
  
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth(); // 0-11
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sun
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptySlots = Array.from({ length: firstDayOfWeek }, (_, i) => i);

  const handlePrev = () => setBaseDate(new Date(year, month - 1, 1));
  const handleNext = () => setBaseDate(new Date(year, month + 1, 1));

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="w-full max-w-[240px] bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-3 shadow-sm">
        <div className="flex items-center justify-between mb-2">
            <button onClick={handlePrev} className="text-slate-400 hover:text-slate-600"><ChevronLeft className="w-3 h-3" /></button>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{monthNames[month]} {year}</span>
            <button onClick={handleNext} className="text-slate-400 hover:text-slate-600"><ChevronRight className="w-3 h-3" /></button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {['S','M','T','W','T','F','S'].map((d, i) => (
                <span key={`${d}-${i}`} className="text-[8px] font-bold text-slate-400">{d}</span>
            ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
            {emptySlots.map((_, i) => <div key={`empty-${i}`} />)}
            {days.map(day => {
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const isDone = history.includes(dateStr);
                const isToday = dateStr === new Date().toISOString().split('T')[0];
                
                return (
                    <button 
                        key={day}
                        title={dateStr}
                        onClick={() => onToggleDate?.(dateStr)}
                        className={`
                            aspect-square rounded-[2px] flex items-center justify-center text-[8px] font-medium transition-all
                            ${isDone 
                                ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
                                : isToday 
                                    ? 'bg-slate-100 text-slate-400 border border-emerald-500 hover:bg-emerald-100/50' 
                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}
                        `}
                    >
                        {day}
                    </button>
                );
            })}
        </div>
    </div>
  );
}

// --- Horizontal Month Timeline ---
function MonthTimeline({ 
  monthIndex, 
  logs,
  onDateClick
}: { 
  monthIndex: number, 
  logs: DailyLogs,
  onDateClick: (date: string) => void
}) {
  const { t } = useLanguage();
  const daysInMonth = new Date(2026, monthIndex + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
        if (e.deltaY === 0) return;
        
        // Allow scrolling inside text bubbles
        const target = e.target as HTMLElement;
        const scrollableContent = target.closest('.overflow-y-auto');
        if (scrollableContent) {
            const el = scrollableContent as HTMLElement;
            if (el.scrollHeight > el.clientHeight) return;
        }

        e.preventDefault();
        el.scrollLeft += e.deltaY;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <div ref={scrollRef} className="relative w-full max-w-full overflow-x-auto pb-8 pt-4 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-track]:bg-slate-100 rounded-lg">
      <div className="flex items-start min-w-max px-8 space-x-6 relative pb-4">
        {/* Horizontal Line */}
        <div className="absolute top-[45px] left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-800 z-0 mx-8 rounded-full" />
        
        {days.map(day => {
          const dateStr = `2026-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const log = logs[dateStr];
          const hasContent = log?.content && log.content.trim().length > 0;
          const isFrench = log?.french;

          return (
            <div key={day} className="flex flex-col items-center relative z-10 w-32 group">
              {/* Date Header */}
              <div className="text-xs font-mono text-slate-400 mb-3">{monthIndex + 1}/{day}</div>
              
              {/* Dot on Line */}
              <div className={`
                 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300
                 ${hasContent || isFrench ? 'bg-indigo-900 border-indigo-900 scale-125' : 'bg-white border-slate-300 dark:border-slate-700 dark:bg-slate-900'}
              `}>
                  {isFrench && <div className="w-1.5 h-1.5 rounded-full bg-amber-600" />}
              </div>

              {/* Content Bubble (Below) */}
              <div className="mt-4 w-full px-1">
                 {hasContent ? (
                   <div 
                     onClick={() => onDateClick(dateStr)}
                     className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-lg shadow-sm text-[10px] leading-relaxed text-slate-600 dark:text-slate-300 max-h-[150px] overflow-y-auto cursor-pointer hover:border-indigo-300 transition-colors custom-scrollbar animate-in fade-in slide-in-from-top-2"
                   >
                     {log.content}
                   </div>
                 ) : (
                   <div 
                     className="h-[60px] w-full cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors border border-transparent hover:border-slate-200 border-dashed"
                     onClick={() => onDateClick(dateStr)}
                   /> 
                 )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// --- Tracker Timeline (小红书笔记 & 丙烯画心得) ---
function TrackerTimeline({
  items,
  type,
  onItemClick
}: {
  items: TrackerItem[],
  type: 'painting' | 'redbook',
  onItemClick: (index: number) => void
}) {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Filter items that have notes
  const itemsWithNotes = items
    .map((item, index) => ({ ...item, index }))
    .filter(item => item.note && item.note.trim().length > 0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      
      // Allow scrolling inside text bubbles
      const target = e.target as HTMLElement;
      const scrollableContent = target.closest('.overflow-y-auto');
      if (scrollableContent) {
        const el = scrollableContent as HTMLElement;
        if (el.scrollHeight > el.clientHeight) return;
      }

      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  if (itemsWithNotes.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-slate-400 italic">
        {t('lang') === 'zh' 
          ? `还没有${type === 'painting' ? '丙烯画' : '小红书'}心得记录` 
          : `No ${type === 'painting' ? 'painting' : 'XHS post'} notes yet`}
      </div>
    );
  }

  const isPainting = type === 'painting';
  const primaryColor = isPainting ? 'amber' : 'slate';

  return (
    <div ref={scrollRef} className="relative w-full max-w-full overflow-x-auto pb-8 pt-4 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-track]:bg-slate-100 rounded-lg">
      <div className="flex items-start min-w-max px-8 space-x-6 relative pb-4">
        {/* Horizontal Line */}
        <div className={`absolute top-[45px] left-0 right-0 h-0.5 ${isPainting ? 'bg-amber-200 dark:bg-amber-900/30' : 'bg-slate-200 dark:bg-slate-800'} z-0 mx-8 rounded-full`} />
        
        {itemsWithNotes.map(({ index, completed, note }) => {
          return (
            <div key={index} className="flex flex-col items-center relative z-10 w-32 group">
              {/* Index Header */}
              <div className={`text-xs font-mono mb-3 ${isPainting ? 'text-amber-600' : 'text-slate-500'}`}>
                #{index + 1}
              </div>
              
              {/* Dot on Line - with golden ring for notes */}
              <div className={`
                relative w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300
                ${completed 
                  ? (isPainting ? 'bg-amber-600 border-amber-600' : 'bg-slate-700 border-slate-700')
                  : (isPainting ? 'bg-white border-amber-400' : 'bg-white border-slate-400')
                }
                scale-125
              `}>
                {/* Golden marker for items with notes */}
                <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${isPainting ? 'bg-amber-500' : 'bg-slate-500'} animate-pulse`} />
              </div>

              {/* Completion Badge */}
              {completed && (
                <div className={`mt-2 text-[9px] px-1.5 py-0.5 rounded-full ${isPainting ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'}`}>
                  ✓ {t('lang') === 'zh' ? '已完成' : 'Done'}
                </div>
              )}

              {/* Note Bubble (Below) */}
              <div className="mt-3 w-full px-1">
                <div 
                  onClick={() => onItemClick(index)}
                  className={`
                    bg-white dark:bg-slate-900 p-3 rounded-lg shadow-sm text-[10px] leading-relaxed 
                    max-h-[150px] overflow-y-auto cursor-pointer transition-all
                    ${isPainting 
                      ? 'border border-amber-200 dark:border-amber-900/30 hover:border-amber-400 hover:shadow-amber-100' 
                      : 'border border-slate-200 dark:border-slate-800 hover:border-slate-400'
                    }
                    custom-scrollbar animate-in fade-in slide-in-from-top-2
                  `}
                >
                  <div className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
                    {note}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// --- Main Component ---

export function Goals() {
  const { t } = useLanguage();
  
  // --- State ---
  const [paintings, setPaintings] = useState<TrackerItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('paintingProgress_v2');
      if (saved) {
        try {
           const parsed = JSON.parse(saved);
           if (Array.isArray(parsed) && parsed[0]?.hasOwnProperty('completed')) return parsed;
        } catch (e) { console.error(e); }
      }
      // Migrate old data
      const oldSaved = localStorage.getItem('paintingProgress');
      if (oldSaved) {
        try {
          const oldParsed = JSON.parse(oldSaved);
          if (Array.isArray(oldParsed)) {
            return oldParsed.map(completed => ({ completed, note: undefined }));
          }
        } catch (e) { console.error(e); }
      }
    }
    return Array(100).fill(null).map((_, i) => ({ completed: i < 31, note: undefined }));
  });

  const [xhsPosts, setXhsPosts] = useState<TrackerItem[]>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('xhsPostsProgress_v2');
        if (saved) {
           try {
              const parsed = JSON.parse(saved);
              if (Array.isArray(parsed) && parsed[0]?.hasOwnProperty('completed')) return parsed;
           } catch (e) { console.error(e); }
        }
        // Migrate old data
        const oldSaved = localStorage.getItem('xhsPostsProgress');
        if (oldSaved) {
          try {
            const oldParsed = JSON.parse(oldSaved);
            if (Array.isArray(oldParsed)) {
              return oldParsed.map(completed => ({ completed, note: undefined }));
            }
          } catch (e) { console.error(e); }
        }
    }
    return Array(300).fill(null).map((_, i) => ({ completed: i < 186, note: undefined }));
  });

  const [bilibiliVideos, setBilibiliVideos] = useState<TrackerItem[]>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('bilibiliVideos_v1');
        if (saved) {
           try {
              const parsed = JSON.parse(saved);
              if (Array.isArray(parsed) && parsed[0]?.hasOwnProperty('completed')) return parsed;
           } catch (e) { console.error(e); }
        }
    }
    return Array(52).fill(null).map(() => ({ completed: false, note: undefined }));
  });

  const [logs, setLogs] = useState<DailyLogs>(() => {
      if (typeof window !== 'undefined') {
          const saved = localStorage.getItem('dailyLogs_v5');
          if (saved) {
            try {
              return JSON.parse(saved);
            } catch (e) { console.error("Failed to parse dailyLogs", e); }
          }
      }
      return {
          '2026-01-08': {
              french: false,
              content: '1. 投递LSE和Stepping Learning\n2. 做好portfolio网页\n3. 有迷雾岛概念'
          },
          '2026-01-09': {
              french: false,
              content: '1. 和Gemmy面试，对UX感兴趣\n2. 观看AI for everyone\n3. 发布迷雾岛自然观察站'
          },
          '2026-01-10': {
              french: false,
              content: '1. 在阳台，晒着太阳读文献很温暖\n2. 情绪崩溃过，觉得被冷落，和S视频缓解了一下但觉得要拿回自己的注意力和主体性\n3. 闪客视频学习\n4. 备课-上课'
          },
          '2026-01-11': {
              french: false,
              content: '1. 上了4小时课，肩膀很累，但很专注学习新的东西\n2. 早上不上课，很开心\n3. 飞书文档进一步学习'
          },
          '2026-01-12': {
              french: false,
              content: '1. 做Gemmy UX设计\n2. 继续学习飞书和设计工具\n3. 整理设计思路'
          },
          '2026-01-13': {
              french: true,
              mood: '我要打败Duolingo里面的Poul，激发我学习',
              content: '1. 学法语-多次排名第一\n2. 完成Gemmy任务，好累啊，从起床到凌晨3四点\n3. 给老爸买了运动手表，老妈1000去做头发'
          },
          '2026-01-14': {
              french: false,
              content: '1. 继续做Gemmy UX设计\n2. 优化用户流程\n3. 整理设计文档'
          },
          '2026-01-15': {
              french: false,
              content: '1. 完成Gemmy UX设计阶段性工作\n2. 总结设计经验\n3. 准备下一步工作'
          }
      };
  });

  // Default Achievements
  const [defaultAchievements, setDefaultAchievements] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('achievements2026_default');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) { console.error("Failed to parse achievements2026_default", e); }
        }
    }
    return { cinephile: false, portfolio: true };
  });

  // Custom Achievements
  const [customAchievements, setCustomAchievements] = useState<CustomAchievement[]>(() => {
      if (typeof window !== 'undefined') {
          const saved = localStorage.getItem('achievements2026_custom');
          if (saved) {
              try {
                  return JSON.parse(saved);
              } catch (e) { console.error("Failed to parse achievements2026_custom", e); }
          }
      }
      return [];
  });

  const [takeaways, setTakeaways] = useState<Takeaway[]>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('takeaways2026_v2');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) { console.error("Failed to parse takeaways2026", e); }
        }
    }
    return [
        {
            id: '1',
            category: 'Little Red Book',
            content: 'Tech founder students, Gemmy potential collaboration opportunities, constant expression, improved action and external communication.\n(教科技公司创始人学生，Gemmy 潜在合作机会，持续表达，行动力和对外沟通能力提升。)'
        },
        {
            id: '2',
            category: 'Web Development',
            content: 'Realized my strong learning ability.\n(意识到自己很强的学习能力。)'
        },
        {
            id: '3',
            category: 'Mindset',
            content: "Don't allow anyone bully yourself, including yourself."
        }
    ];
  });

  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return now.getFullYear() === 2026 ? now.getMonth() : 0;
  });

  // --- Dialogs ---
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [tempLog, setTempLog] = useState<DailyLog>({ french: false, content: '', mood: '' });
  const [showAddAchievement, setShowAddAchievement] = useState(false);
  const [newAchievementTitle, setNewAchievementTitle] = useState('');
  const [showTimeline, setShowTimeline] = useState(false);
  const [showPaintingTimeline, setShowPaintingTimeline] = useState(false);
  const [showXhsTimeline, setShowXhsTimeline] = useState(false);
  const [showBilibiliTimeline, setShowBilibiliTimeline] = useState(false);
  
  // Takeaway Dialog State
  const [showTakeawayDialog, setShowTakeawayDialog] = useState(false);
  const [editingTakeaway, setEditingTakeaway] = useState<Takeaway | null>(null);
  const [takeawayForm, setTakeawayForm] = useState({ category: '', content: '' });

  // Self-Care Reminder State
  const [selfCareReminder, setSelfCareReminder] = useState<SelfCareReminder>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('selfCareReminder_v1');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) { console.error(e); }
      }
    }
    return {
      zh: '加强休息 健身，不要一口气工作太久',
      en: 'Take breaks and exercise, don\'t work for too long at once'
    };
  });
  const [showEditReminder, setShowEditReminder] = useState(false);
  const [tempReminder, setTempReminder] = useState<SelfCareReminder>({ zh: '', en: '' });

  // Tracker Note Dialog State
  const [editingTrackerNote, setEditingTrackerNote] = useState<{ type: 'painting' | 'xhs' | 'bilibili', index: number } | null>(null);
  const [tempTrackerNote, setTempTrackerNote] = useState('');

  // Travel Exploration State
  const [travelPlaces, setTravelPlaces] = useState<TravelPlace[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('travelPlaces_v1');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) { console.error(e); }
      }
    }
    return [
      { id: '1', name: 'Paris, France', visited: true, date: '2024-06', notes: 'Amazing art museums' },
      { id: '2', name: 'Tokyo, Japan', visited: false },
      { id: '3', name: 'New York, USA', visited: true, date: '2025-03' },
      { id: '4', name: 'Barcelona, Spain', visited: false }
    ];
  });
  const [showAddTravel, setShowAddTravel] = useState(false);
  const [newTravelName, setNewTravelName] = useState('');
  const [newTravelVisited, setNewTravelVisited] = useState(false); // Track if adding as visited
  const [editingTravel, setEditingTravel] = useState<TravelPlace | null>(null);
  const [travelForm, setTravelForm] = useState({ name: '', date: '', notes: '' });

  // Ideas & Tasks State
  const [upcomingTasks, setUpcomingTasks] = useState<IdeaItem[]>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('goals_upcomingTasks_v2');
        if (saved) {
            try { return JSON.parse(saved); } catch (e) { console.error(e); }
        }
    }
    return [
        { id: '1', content: 'UX练习题', completed: false },
        { id: '2', content: 'The Language of Food: A Linguist Reads the Menu阅读', completed: false },
        { id: '3', content: '产品经理书阅读', completed: false },
        { id: '4', content: 'AI 技术脉络：思维导图', completed: false }
    ];
  });

  const [longTermIdeas, setLongTermIdeas] = useState<IdeaItem[]>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('goals_longTermIdeas_v2');
        if (saved) {
            try { return JSON.parse(saved); } catch (e) { console.error(e); }
        }
    }
    return [
        { id: '1', content: '吃瓜文档' },
        { id: '2', content: '全女青旅' },
        { id: '3', content: 'Start a YouTube channel about art' },
        { id: '4', content: 'Learn 3D modeling' }
    ];
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('goals_habits_v4');
        if (saved) {
            try { return JSON.parse(saved); } catch (e) { console.error(e); }
        }
    }
    return [
        { id: '1', title: '领英投递简历', count: 0, history: [] },
        { id: '2', title: 'Requirement-Tech Translation Practice', count: 0, history: [] },
        { id: '3', title: 'AI思维导图', count: 0, history: [] }
    ];
  });

  const [newTaskInput, setNewTaskInput] = useState('');
  const [newIdeaInput, setNewIdeaInput] = useState('');
  const [newHabitInput, setNewHabitInput] = useState('');

  // Editing State
  const [editingTask, setEditingTask] = useState<IdeaItem | null>(null);
  const [editingIdea, setEditingIdea] = useState<IdeaItem | null>(null);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [editInputValue, setEditInputValue] = useState('');

  // --- Effects ---
  useEffect(() => localStorage.setItem('paintingProgress_v2', JSON.stringify(paintings)), [paintings]);
  useEffect(() => localStorage.setItem('xhsPostsProgress_v2', JSON.stringify(xhsPosts)), [xhsPosts]);
  useEffect(() => localStorage.setItem('bilibiliVideos_v1', JSON.stringify(bilibiliVideos)), [bilibiliVideos]);
  useEffect(() => localStorage.setItem('dailyLogs_v5', JSON.stringify(logs)), [logs]);
  useEffect(() => localStorage.setItem('achievements2026_default', JSON.stringify(defaultAchievements)), [defaultAchievements]);
  useEffect(() => localStorage.setItem('achievements2026_custom', JSON.stringify(customAchievements)), [customAchievements]);
  useEffect(() => localStorage.setItem('takeaways2026_v2', JSON.stringify(takeaways)), [takeaways]);
  useEffect(() => localStorage.setItem('selfCareReminder_v1', JSON.stringify(selfCareReminder)), [selfCareReminder]);
  useEffect(() => localStorage.setItem('travelPlaces_v1', JSON.stringify(travelPlaces)), [travelPlaces]);
  
  useEffect(() => localStorage.setItem('goals_upcomingTasks_v2', JSON.stringify(upcomingTasks)), [upcomingTasks]);
  useEffect(() => localStorage.setItem('goals_longTermIdeas_v2', JSON.stringify(longTermIdeas)), [longTermIdeas]);
  useEffect(() => localStorage.setItem('goals_habits_v4', JSON.stringify(habits)), [habits]);

  // --- Handlers ---
  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    setTempLog(logs[date] || { french: false, content: '', mood: '' });
  };

  const saveLog = () => {
    if (selectedDate) {
      setLogs(prev => ({ ...prev, [selectedDate]: tempLog }));
      setSelectedDate(null);
    }
  };

  const addCustomAchievement = () => {
      if (!newAchievementTitle.trim()) return;
      const newAch: CustomAchievement = {
          id: Date.now().toString(),
          title: newAchievementTitle,
          completed: false
      };
      setCustomAchievements(prev => [...prev, newAch]);
      setNewAchievementTitle('');
      setShowAddAchievement(false);
  };

  const removeCustomAchievement = (id: string) => {
      setCustomAchievements(prev => prev.filter(a => a.id !== id));
  };

  const toggleCustomAchievement = (id: string) => {
      setCustomAchievements(prev => prev.map(a => 
          a.id === id ? { ...a, completed: !a.completed } : a
      ));
  };

  // Takeaway Handlers
  const openTakeawayDialog = (takeaway?: Takeaway) => {
      if (takeaway) {
          setEditingTakeaway(takeaway);
          setTakeawayForm({ category: takeaway.category, content: takeaway.content });
      } else {
          setEditingTakeaway(null);
          setTakeawayForm({ category: '', content: '' });
      }
      setShowTakeawayDialog(true);
  };

  const saveTakeaway = () => {
      if (!takeawayForm.category || !takeawayForm.content) return;
      
      if (editingTakeaway) {
          setTakeaways(prev => prev.map(t => 
              t.id === editingTakeaway.id 
              ? { ...t, category: takeawayForm.category, content: takeawayForm.content } 
              : t
          ));
      } else {
          setTakeaways(prev => [...prev, {
              id: Date.now().toString(),
              category: takeawayForm.category,
              content: takeawayForm.content
          }]);
      }
      setShowTakeawayDialog(false);
  };

  const deleteTakeaway = (id: string) => {
      if (confirm('Delete this harvest?')) {
          setTakeaways(prev => prev.filter(t => t.id !== id));
      }
  };

  // Idea Handlers
  const addUpcomingTask = () => {
      if (!newTaskInput.trim()) return;
      setUpcomingTasks(prev => [...prev, { id: Date.now().toString(), content: newTaskInput, completed: false }]);
      setNewTaskInput('');
  };

  const toggleUpcomingTask = (id: string) => {
      setUpcomingTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteUpcomingTask = (id: string) => {
      setUpcomingTasks(prev => prev.filter(t => t.id !== id));
  };

  const addLongTermIdea = () => {
      if (!newIdeaInput.trim()) return;
      setLongTermIdeas(prev => [...prev, { id: Date.now().toString(), content: newIdeaInput }]);
      setNewIdeaInput('');
  };

  const deleteLongTermIdea = (id: string) => {
      setLongTermIdeas(prev => prev.filter(t => t.id !== id));
  };

  // Edit Handlers
  const openEditTask = (task: IdeaItem) => {
      setEditingTask(task);
      setEditInputValue(task.content);
  };

  const saveEditedTask = () => {
      if (!editingTask || !editInputValue.trim()) return;
      setUpcomingTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, content: editInputValue } : t));
      setEditingTask(null);
      setEditInputValue('');
  };

  const openEditIdea = (idea: IdeaItem) => {
      setEditingIdea(idea);
      setEditInputValue(idea.content);
  };

  const saveEditedIdea = () => {
      if (!editingIdea || !editInputValue.trim()) return;
      setLongTermIdeas(prev => prev.map(t => t.id === editingIdea.id ? { ...t, content: editInputValue } : t));
      setEditingIdea(null);
      setEditInputValue('');
  };

  // Habit Handlers
  const addHabit = () => {
      if (!newHabitInput.trim()) return;
      setHabits(prev => [...prev, { id: Date.now().toString(), title: newHabitInput, count: 0, history: [] }]);
      setNewHabitInput('');
  };

  const deleteHabit = (id: string) => {
      setHabits(prev => prev.filter(h => h.id !== id));
  };

  const checkInHabit = (id: string) => {
      const today = new Date().toISOString().split('T')[0];
      setHabits(prev => prev.map(h => {
          if (h.id === id) {
              if (h.history.includes(today)) return h; // Already checked in
              return { 
                  ...h, 
                  count: h.count + 1, 
                  history: [...h.history, today] 
              };
          }
          return h;
      }));
  };

  const toggleHabitDate = (id: string, date: string) => {
      setHabits(prev => prev.map(h => {
          if (h.id === id) {
              const exists = h.history.includes(date);
              let newHistory;
              let newCount = h.count;
              
              if (exists) {
                  newHistory = h.history.filter(d => d !== date);
                  newCount = Math.max(0, h.count - 1);
              } else {
                  newHistory = [...h.history, date];
                  newCount = h.count + 1;
              }
              
              return { 
                  ...h, 
                  count: newCount, 
                  history: newHistory 
              };
          }
          return h;
      }));
  };

  const openEditHabit = (habit: Habit) => {
      setEditingHabit(habit);
      setEditInputValue(habit.title);
  };

  const saveEditedHabit = () => {
      if (!editingHabit || !editInputValue.trim()) return;
      setHabits(prev => prev.map(h => h.id === editingHabit.id ? { ...h, title: editInputValue } : h));
      setEditingHabit(null);
      setEditInputValue('');
  };

  // Tracker Note Handlers
  const openTrackerNoteDialog = (type: 'painting' | 'xhs' | 'bilibili', index: number) => {
    const items = type === 'painting' ? paintings : type === 'xhs' ? xhsPosts : bilibiliVideos;
    setEditingTrackerNote({ type, index });
    setTempTrackerNote(items[index].note || '');
  };

  const saveTrackerNote = () => {
    if (!editingTrackerNote) return;
    const { type, index } = editingTrackerNote;
    
    if (type === 'painting') {
      setPaintings(prev => prev.map((item, i) => 
        i === index ? { ...item, note: tempTrackerNote.trim() || undefined } : item
      ));
    } else if (type === 'xhs') {
      setXhsPosts(prev => prev.map((item, i) => 
        i === index ? { ...item, note: tempTrackerNote.trim() || undefined } : item
      ));
    } else if (type === 'bilibili') {
      setBilibiliVideos(prev => prev.map((item, i) => 
        i === index ? { ...item, note: tempTrackerNote.trim() || undefined } : item
      ));
    }
    
    setEditingTrackerNote(null);
    setTempTrackerNote('');
  };

  // Travel Handlers
  const addTravelPlace = () => {
    if (!newTravelName.trim()) return;
    setTravelPlaces(prev => [...prev, {
      id: Date.now().toString(),
      name: newTravelName,
      visited: newTravelVisited
    }]);
    setNewTravelName('');
    setNewTravelVisited(false);
    setShowAddTravel(false);
  };

  const toggleTravelVisited = (id: string) => {
    setTravelPlaces(prev => prev.map(place =>
      place.id === id ? { ...place, visited: !place.visited } : place
    ));
  };

  const openTravelDialog = (place: TravelPlace) => {
    setEditingTravel(place);
    setTravelForm({
      name: place.name,
      date: place.date || '',
      notes: place.notes || ''
    });
  };

  const saveTravelDetails = () => {
    if (!editingTravel) return;
    setTravelPlaces(prev => prev.map(place =>
      place.id === editingTravel.id
        ? { ...place, ...travelForm }
        : place
    ));
    setEditingTravel(null);
  };

  const deleteTravelPlace = (id: string) => {
    setTravelPlaces(prev => prev.filter(place => place.id !== id));
  };

  // Helper stats
  const logCount = Object.keys(logs).length;

  return (
    <section className="py-20 bg-transparent">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col items-center justify-center mb-8">
             <div className="flex items-center space-x-3 mb-4">
                <div className="h-px w-12 bg-indigo-900/30 dark:bg-indigo-400/30"></div>
                <h2 className="text-3xl font-bold text-indigo-950 dark:text-indigo-100 tracking-tight">
                    {t('goals.title')}
                </h2>
                <div className="h-px w-12 bg-indigo-900/30 dark:bg-indigo-400/30"></div>
             </div>
             
             {/* Manifesto */}
             <div className="text-center animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-300">
                <p className="text-lg md:text-xl font-serif italic text-indigo-900/70 dark:text-indigo-200/70">
                    "我坚定地相信我会财富自由"
                </p>
             </div>

             {/* 2027 Vision Verification */}
             <div className="mt-8 mb-4 max-w-2xl mx-auto animate-in fade-in zoom-in duration-1000 delay-500">
                <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm rounded-xl border border-indigo-100/50 dark:border-indigo-900/30 p-4 text-center">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400 dark:text-indigo-500 mb-4">
                        {t('verification.title')}
                    </h3>
                    <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
                        {[
                            { label: t('verification.xhs'), target: t('verification.xhs.target') },
                            { label: t('verification.salary'), target: t('verification.salary.target') },
                            { label: t('verification.french'), target: t('verification.french.target') }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center group cursor-default">
                                <span className="text-xs font-semibold text-slate-400 group-hover:text-indigo-500 transition-colors uppercase tracking-wide mb-1">{item.label}</span>
                                <span className="text-xl font-bold text-slate-700 dark:text-slate-200 font-serif group-hover:scale-110 transition-transform duration-300">{item.target}</span>
                            </div>
                        ))}
                    </div>
                </div>
             </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
            
            {/* LEFT: Daily Journal (Compact) - Spans 4 cols on large screens */}
            <Card className="lg:col-span-4 border-slate-200 dark:border-slate-800 shadow-lg h-full flex flex-col">
                <CardHeader className="pb-2 border-b border-slate-100 dark:border-slate-800/50">
                     <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-2">
                             <BookOpen className="w-5 h-5 text-indigo-900" />
                             <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">Daily Journal</CardTitle>
                         </div>
                         <div className="flex items-center space-x-2">
                           <Button 
                               size="icon" 
                               variant="ghost" 
                               onClick={() => setShowTimeline(true)} 
                               title="View Timeline"
                               className="h-8 w-8 text-indigo-900 hover:bg-indigo-50"
                           >
                               <Activity className="w-4 h-4" />
                           </Button>
                           <Button size="sm" onClick={() => {
                               const today = new Date();
                               handleDateClick(`2026-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`);
                           }} className="bg-indigo-900 text-white h-8 px-3 text-xs">
                               <Pen className="w-3 h-3 mr-1.5" />
                               Log
                           </Button>
                         </div>
                     </div>
                </CardHeader>
                <CardContent className="pt-6 flex-1">
                    <CompactCalendar 
                        logs={logs} 
                        onDateClick={handleDateClick} 
                        currentMonth={currentMonth}
                        setCurrentMonth={setCurrentMonth}
                    />
                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/50">
                        <div className="flex items-center justify-between text-sm text-slate-500">
                             <span>Total Entries</span>
                             <span className="font-bold text-indigo-900 dark:text-indigo-300">{logCount}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* RIGHT: Achievements & Mini Trackers - Spans 8 cols */}
            <div className="lg:col-span-8 flex flex-col gap-6">

                {/* Wellness Reminder */}
                <div className="bg-gradient-to-r from-amber-50 to-white dark:from-amber-900/10 dark:to-slate-900/10 border border-amber-100 dark:border-amber-800/30 rounded-xl p-4 flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-right-4 duration-700">
                   <div className="flex items-center space-x-4">
                     <div className="p-2.5 bg-amber-100/50 dark:bg-amber-800/30 rounded-full text-amber-700 dark:text-amber-400">
                        <Coffee className="w-5 h-5" />
                     </div>
                     <div>
                       <h4 className="text-sm font-semibold text-amber-950 dark:text-amber-200">Self-Care Reminder</h4>
                       <p className="text-xs text-amber-900/70 dark:text-amber-400/70 mt-0.5 font-medium">
                          {t('lang') === 'zh' ? selfCareReminder.zh : selfCareReminder.en}
                       </p>
                     </div>
                   </div>
                   <Button 
                     variant="ghost" 
                     size="sm" 
                     onClick={() => {
                       setTempReminder({ ...selfCareReminder });
                       setShowEditReminder(true);
                     }}
                     className="text-amber-700 hover:bg-amber-100 dark:hover:bg-amber-800/30 h-8 shrink-0"
                   >
                     <Pencil className="w-3.5 h-3.5" />
                   </Button>
                </div>
                
                {/* Achievements Section */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Trophy className="w-5 h-5 text-amber-700" />
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Achievements</h3>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => setShowAddAchievement(true)} className="text-indigo-600 hover:bg-indigo-50 h-8">
                            <Plus className="w-4 h-4 mr-1" /> Add
                        </Button>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {/* Default 1: Cinephile */}
                        <div 
                            className={`p-3 rounded-lg border cursor-pointer transition-all ${defaultAchievements.cinephile ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-100'}`}
                            onClick={() => setDefaultAchievements(prev => ({ ...prev, cinephile: !prev.cinephile }))}
                        >
                             <div className="flex justify-between items-start">
                                 <span className="text-sm font-bold text-slate-700">Cinephile Site</span>
                                 {defaultAchievements.cinephile && <Star className="w-4 h-4 text-amber-700 fill-amber-700" />}
                             </div>
                        </div>

                         {/* Default 2: Portfolio */}
                         <div 
                            className={`p-3 rounded-lg border cursor-pointer transition-all ${defaultAchievements.portfolio ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50 border-slate-100'}`}
                            onClick={() => setDefaultAchievements(prev => ({ ...prev, portfolio: !prev.portfolio }))}
                        >
                             <div className="flex justify-between items-start">
                                 <span className="text-sm font-bold text-slate-700">Portfolio</span>
                                 {defaultAchievements.portfolio && <Sparkles className="w-4 h-4 text-indigo-900 fill-indigo-900" />}
                             </div>
                        </div>

                        {/* Custom Achievements */}
                        {customAchievements.map((ach) => (
                             <div 
                                key={ach.id}
                                className={`group relative p-3 rounded-lg border cursor-pointer transition-all ${ach.completed ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100'}`}
                                onClick={() => toggleCustomAchievement(ach.id)}
                            >
                                <div className="flex justify-between items-start">
                                    <span className="text-sm font-bold text-slate-700 truncate pr-4">{ach.title}</span>
                                    {ach.completed && <CheckCircle2 className="w-4 h-4 text-emerald-700 fill-emerald-700" />}
                                </div>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); removeCustomAchievement(ach.id); }}
                                    className="absolute -top-1.5 -right-1.5 bg-white shadow-sm border border-slate-200 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="w-3 h-3 text-red-400" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trackers Row */}
                <div className="grid md:grid-cols-2 gap-6 h-full">
                     <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
                         <CardContent className="p-5 h-full">
                             <MiniTracker 
                                label={t('goals.xhs.posts')}
                                icon={Instagram}
                                total={300}
                                completed={xhsPosts.filter(item => item.completed).length}
                                items={xhsPosts}
                                onToggle={(i) => {
                                    const n = [...xhsPosts];
                                    n[i] = { ...n[i], completed: !n[i].completed };
                                    setXhsPosts(n);
                                }}
                                onItemClick={(i) => openTrackerNoteDialog('xhs', i)}
                                onTimelineClick={() => setShowXhsTimeline(true)}
                                activeColorClass="bg-slate-700"
                             />
                         </CardContent>
                     </Card>

                     <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
                         <CardContent className="p-5 h-full">
                             <MiniTracker 
                                label={t('goals.paintings')}
                                icon={Palette}
                                total={100}
                                completed={paintings.filter(item => item.completed).length}
                                items={paintings}
                                onToggle={(i) => {
                                    const n = [...paintings];
                                    n[i] = { ...n[i], completed: !n[i].completed };
                                    setPaintings(n);
                                }}
                                onItemClick={(i) => openTrackerNoteDialog('painting', i)}
                                onTimelineClick={() => setShowPaintingTimeline(true)}
                                activeColorClass="bg-amber-700"
                             />
                         </CardContent>
                     </Card>

                     <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
                         <CardContent className="p-5 h-full">
                             <MiniTracker 
                                label={t('habits.bilibili')}
                                icon={Video}
                                total={52}
                                completed={bilibiliVideos.filter(item => item.completed).length}
                                items={bilibiliVideos}
                                onToggle={(i) => {
                                    const n = [...bilibiliVideos];
                                    n[i] = { ...n[i], completed: !n[i].completed };
                                    setBilibiliVideos(n);
                                }}
                                onItemClick={(i) => openTrackerNoteDialog('bilibili', i)}
                                onTimelineClick={() => setShowBilibiliTimeline(true)}
                                activeColorClass="bg-pink-600"
                             />
                         </CardContent>
                     </Card>
                </div>

            </div>
        </div>

        {/* Harvest / Takeaways Section */}
        <div className="mt-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-2">
                     <Sprout className="w-5 h-5 text-emerald-600" />
                     <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t('harvest.title')}</h3>
                 </div>
                 <Button variant="ghost" size="sm" onClick={() => openTakeawayDialog()} className="text-emerald-700 hover:bg-emerald-50 h-8">
                     <Plus className="w-4 h-4 mr-1" /> {t('harvest.add')}
                 </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {takeaways.map(takeaway => (
                     <div key={takeaway.id} className="relative group p-5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700/70">{takeaway.category}</span>
                              <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                          <MoreHorizontal className="w-4 h-4 text-slate-400" />
                                      </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                      <DropdownMenuItem onClick={() => openTakeawayDialog(takeaway)}>
                                          <Pencil className="w-3 h-3 mr-2" /> Edit
                                      </DropdownMenuItem>
                                      <DropdownMenuItem onClick={() => deleteTakeaway(takeaway.id)} className="text-red-600 focus:text-red-600">
                                          <Trash2 className="w-3 h-3 mr-2" /> Delete
                                      </DropdownMenuItem>
                                  </DropdownMenuContent>
                              </DropdownMenu>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                              {takeaway.content}
                          </p>
                     </div>
                 ))}
                 
                 {takeaways.length === 0 && (
                     <div className="col-span-full py-12 text-center text-slate-400 text-sm border-2 border-dashed border-slate-100 rounded-lg">
                         {t('harvest.empty')}
                     </div>
                 )}
            </div>
        </div>

        {/* Travel Exploration Section */}
        <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950/30 rounded-xl border border-blue-200 dark:border-indigo-900/30 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-2">
                     <Globe className="w-5 h-5 text-indigo-600" />
                     <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                         {t('lang') === 'zh' ? '旅行探索 · 对世界的探索' : 'Travel Exploration · Discovering the World'}
                     </h3>
                 </div>
                 <Button variant="ghost" size="sm" onClick={() => setShowAddTravel(true)} className="text-indigo-600 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 h-8">
                     <Plus className="w-4 h-4 mr-1" /> {t('lang') === 'zh' ? '添加' : 'Add'}
                 </Button>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                 {travelPlaces.map(place => (
                     <div 
                         key={place.id} 
                         className={`group relative p-4 rounded-lg border transition-all cursor-pointer ${
                             place.visited 
                             ? 'bg-indigo-100/50 dark:bg-indigo-900/20 border-indigo-300 dark:border-indigo-800' 
                             : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-800'
                         }`}
                         onClick={() => openTravelDialog(place)}
                     >
                          <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-1.5">
                                  {place.visited ? (
                                      <MapPin className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                                  ) : (
                                      <Plane className="w-4 h-4 text-slate-400" />
                                  )}
                              </div>
                              <button
                                  onClick={(e) => {
                                      e.stopPropagation();
                                      toggleTravelVisited(place.id);
                                  }}
                                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                  <CheckCircle2 className={`w-4 h-4 ${place.visited ? 'text-indigo-600' : 'text-slate-300'}`} />
                              </button>
                          </div>
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">{place.name}</p>
                          {place.date && (
                              <p className="text-xs text-slate-500 dark:text-slate-400">{place.date}</p>
                          )}
                          {place.notes && (
                              <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{place.notes}</p>
                              </div>
                          )}
                     </div>
                 ))}
                 {travelPlaces.length === 0 && (
                     <div className="col-span-full text-center py-8 text-sm text-slate-400 italic">
                         {t('lang') === 'zh' ? '还没有旅行记录，添加你想去或去过的地方吧！' : 'No travel records yet. Add places you want to visit or have visited!'}
                     </div>
                 )}
            </div>
        </div>

        {/* Ideas & Plans Section (Top Row: Tasks & Ideas) */}
        <div className="mt-6 grid lg:grid-cols-2 gap-6">
             {/* 1: Upcoming Tasks (Immediate) */}
             <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col h-full">
                 <div className="flex items-center gap-2 mb-4">
                     <ListTodo className="w-5 h-5 text-indigo-600" />
                     <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upcoming Tasks</h3>
                 </div>
                 
                 <div className="flex gap-2 mb-4">
                     <Input 
                         placeholder="Add a new task..." 
                         value={newTaskInput} 
                         onChange={(e) => setNewTaskInput(e.target.value)}
                         onKeyDown={(e) => e.key === 'Enter' && addUpcomingTask()}
                         className="h-9"
                     />
                     <Button size="sm" onClick={addUpcomingTask} className="h-9 w-9 p-0 bg-indigo-900 hover:bg-indigo-800">
                         <Plus className="w-4 h-4" />
                     </Button>
                 </div>

                 <div className="space-y-2 flex-1 overflow-y-auto max-h-[300px] custom-scrollbar pr-1">
                     {upcomingTasks.map(task => (
                         <div key={task.id} className="group flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all">
                             <div className="flex items-center gap-3 overflow-hidden">
                                 <Checkbox 
                                     checked={task.completed} 
                                     onCheckedChange={() => toggleUpcomingTask(task.id)}
                                     className="border-slate-300 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                                 />
                                 <span className={`text-sm text-slate-700 truncate ${task.completed ? 'line-through text-slate-400' : ''}`}>
                                     {task.content}
                                 </span>
                             </div>
                             <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                     onClick={() => openEditTask(task)}
                                     className="mr-2 text-slate-400 hover:text-indigo-600"
                                     title="Edit"
                                 >
                                     <Pencil className="w-3.5 h-3.5" />
                                 </button>
                                 <button 
                                     onClick={() => deleteUpcomingTask(task.id)}
                                     className="text-slate-400 hover:text-red-500"
                                     title="Delete"
                                 >
                                     <Trash2 className="w-3.5 h-3.5" />
                                 </button>
                             </div>
                         </div>
                     ))}
                     {upcomingTasks.length === 0 && (
                         <div className="text-center py-8 text-xs text-slate-400 italic">No upcoming tasks.</div>
                     )}
                 </div>
             </div>

             {/* 2: Idea Pool (Future) */}
             <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col h-full">
                 <div className="flex items-center gap-2 mb-4">
                     <Lightbulb className="w-5 h-5 text-amber-500" />
                     <h3 className="text-lg font-bold text-slate-900 dark:text-white">Idea Pool</h3>
                 </div>

                 <div className="flex gap-2 mb-4">
                     <Input 
                         placeholder="Add a future idea..." 
                         value={newIdeaInput} 
                         onChange={(e) => setNewIdeaInput(e.target.value)}
                         onKeyDown={(e) => e.key === 'Enter' && addLongTermIdea()}
                         className="h-9 border-amber-200 focus-visible:ring-amber-500/20"
                     />
                     <Button size="sm" onClick={addLongTermIdea} className="h-9 w-9 p-0 bg-amber-600 hover:bg-amber-700">
                         <Plus className="w-4 h-4" />
                     </Button>
                 </div>

                 <div className="space-y-2 flex-1 overflow-y-auto max-h-[300px] custom-scrollbar pr-1">
                     {longTermIdeas.map(idea => (
                         <div key={idea.id} className="group flex items-start justify-between p-3 rounded-lg border border-amber-100/50 hover:border-amber-200 bg-amber-50/30 hover:bg-amber-50/50 transition-all">
                             <div className="flex items-start gap-2.5">
                                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                                 <span className="text-sm text-slate-700 leading-relaxed">
                                     {idea.content}
                                 </span>
                             </div>
                             <div className="flex items-center mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <button 
                                     onClick={() => openEditIdea(idea)}
                                     className="mr-2 text-slate-400 hover:text-amber-600"
                                     title="Edit"
                                 >
                                     <Pencil className="w-3.5 h-3.5" />
                                 </button>
                                 <button 
                                     onClick={() => deleteLongTermIdea(idea.id)}
                                     className="text-slate-400 hover:text-red-500"
                                     title="Delete"
                                 >
                                     <Trash2 className="w-3.5 h-3.5" />
                                 </button>
                             </div>
                         </div>
                     ))}
                     {longTermIdeas.length === 0 && (
                         <div className="text-center py-8 text-xs text-slate-400 italic">No ideas yet.</div>
                     )}
                 </div>
             </div>
        </div>

        {/* 3: Daily Habits (Bottom Row - Full Width & Elegant) */}
        <div className="mt-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
                        <Repeat className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('habits.title')}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t('habits.subtitle')}</p>
                    </div>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <Input 
                        placeholder={t('habits.new.placeholder')}
                        value={newHabitInput} 
                        onChange={(e) => setNewHabitInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addHabit()}
                        className="h-10 border-emerald-200 focus-visible:ring-emerald-500/20 max-w-xs"
                    />
                    <Button onClick={addHabit} className="h-10 bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm">
                        <Plus className="w-4 h-4 mr-2" /> {t('habits.add')}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {habits.map(habit => {
                     const today = new Date().toISOString().split('T')[0];
                     const isDoneToday = habit.history.includes(today);
                     
                     return (
                         <div key={habit.id} className={`group flex flex-col xl:flex-row gap-5 p-5 rounded-2xl border transition-all duration-300 ${isDoneToday ? 'bg-emerald-50/30 border-emerald-200/60 shadow-sm' : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50 hover:border-slate-300 hover:shadow-md'}`}>
                             {/* Stats & Actions Section */}
                             <div className="flex-1 flex flex-col justify-between min-h-[160px]">
                                <div>
                                    <div className="flex items-start justify-between mb-3">
                                        <h4 className={`text-lg font-bold leading-tight ${isDoneToday ? 'text-emerald-950' : 'text-slate-800 dark:text-slate-200'}`}>
                                            {habit.title}
                                        </h4>
                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                                            <button onClick={() => openEditHabit(habit)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-md transition-all"><Pencil className="w-3.5 h-3.5" /></button>
                                            <button onClick={() => deleteHabit(habit.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-white rounded-md transition-all"><Trash2 className="w-3.5 h-3.5" /></button>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-2 mt-4">
                                        <div className="flex justify-between items-center text-xs text-slate-500">
                                             <span>Total Days</span>
                                             <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{habit.count}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs text-slate-500">
                                             <span>Consistency</span>
                                             <div className="flex items-center gap-2">
                                                 <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                                     <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(100, (habit.count / 30) * 100)}%` }} />
                                                 </div>
                                                 <span className="font-mono font-bold text-emerald-600">
                                                     {Math.round((habit.count / 30) * 100)}%
                                                 </span>
                                             </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6">
                                     {!isDoneToday ? (
                                         <Button 
                                             size="sm" 
                                             onClick={() => checkInHabit(habit.id)}
                                             className="w-full h-9 text-sm bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300 shadow-sm transition-all"
                                         >
                                             Mark Complete
                                         </Button>
                                     ) : (
                                        <div className="flex items-center justify-center w-full h-9 text-sm font-bold text-emerald-800 bg-emerald-100/80 rounded-md border border-emerald-200">
                                            <CheckCircle2 className="w-4 h-4 mr-2" /> Completed
                                        </div>
                                     )}
                                </div>
                             </div>

                             {/* Calendar Section */}
                             <div className="flex-shrink-0 flex justify-center xl:justify-end">
                                <HabitCalendar history={habit.history} onToggleDate={(date) => toggleHabitDate(habit.id, date)} />
                             </div>
                         </div>
                     );
                 })}
                 
                 {habits.length === 0 && (
                     <div className="col-span-full py-16 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                        <div className="p-4 bg-white rounded-full shadow-sm mb-3">
                            <Repeat className="w-8 h-8 text-emerald-200" />
                        </div>
                        <h4 className="text-slate-900 font-medium mb-1">{t('habits.empty.title')}</h4>
                        <p className="text-sm text-slate-500">{t('habits.empty.desc')}</p>
                     </div>
                 )}
            </div>
        </div>

        {/* Edit Dialogs */}
        <Dialog open={!!editingTask} onOpenChange={(open) => !open && setEditingTask(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Task</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                    <Input 
                        value={editInputValue} 
                        onChange={(e) => setEditInputValue(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && saveEditedTask()}
                    />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setEditingTask(null)}>Cancel</Button>
                    <Button onClick={saveEditedTask} className="bg-indigo-900">Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        <Dialog open={!!editingIdea} onOpenChange={(open) => !open && setEditingIdea(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Idea</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                    <Input 
                        value={editInputValue} 
                        onChange={(e) => setEditInputValue(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && saveEditedIdea()}
                    />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setEditingIdea(null)}>Cancel</Button>
                    <Button onClick={saveEditedIdea} className="bg-amber-600 hover:bg-amber-700">Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        <Dialog open={!!editingHabit} onOpenChange={(open) => !open && setEditingHabit(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('habits.edit')}</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                    <Input 
                        value={editInputValue} 
                        onChange={(e) => setEditInputValue(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && saveEditedHabit()}
                    />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setEditingHabit(null)}>Cancel</Button>
                    <Button onClick={saveEditedHabit} className="bg-emerald-600 hover:bg-emerald-700">Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Edit Self-Care Reminder Dialog */}
        <Dialog open={showEditReminder} onOpenChange={setShowEditReminder}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Coffee className="w-5 h-5 text-amber-700" />
                        Edit Self-Care Reminder
                    </DialogTitle>
                    <DialogDescription>Update your daily self-care reminder in both languages.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="reminder-zh" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            中文提醒
                        </Label>
                        <Textarea 
                            id="reminder-zh"
                            placeholder="例如：加强休息 健身，不要一口气工作太久"
                            value={tempReminder.zh}
                            onChange={(e) => setTempReminder(prev => ({ ...prev, zh: e.target.value }))}
                            className="min-h-[80px]"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="reminder-en" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            English Reminder
                        </Label>
                        <Textarea 
                            id="reminder-en"
                            placeholder="e.g., Take breaks and exercise, don't work for too long at once"
                            value={tempReminder.en}
                            onChange={(e) => setTempReminder(prev => ({ ...prev, en: e.target.value }))}
                            className="min-h-[80px]"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setShowEditReminder(false)}>Cancel</Button>
                    <Button 
                        onClick={() => {
                            setSelfCareReminder(tempReminder);
                            setShowEditReminder(false);
                        }}
                        className="bg-amber-600 hover:bg-amber-700"
                    >
                        Save
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Add Achievement Dialog */}
        <Dialog open={showAddAchievement} onOpenChange={setShowAddAchievement}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Achievement</DialogTitle>
                    <DialogDescription>What do you want to achieve in 2026?</DialogDescription>
                </DialogHeader>
                <Input 
                    placeholder="e.g., Read 20 Books" 
                    value={newAchievementTitle}
                    onChange={(e) => setNewAchievementTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addCustomAchievement()}
                />
                <DialogFooter>
                    <Button variant="outline" onClick={() => setShowAddAchievement(false)}>Cancel</Button>
                    <Button onClick={addCustomAchievement}>Add</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Month Timeline Dialog */}
        <Dialog open={showTimeline} onOpenChange={setShowTimeline}>
             <DialogContent className="max-w-4xl w-full">
                 <DialogHeader>
                     <DialogTitle className="flex items-center gap-2">
                         <CalendarIcon className="w-5 h-5 text-indigo-900" />
                         <span>{t(`month.${currentMonth}`)} Timeline</span>
                     </DialogTitle>
                     <DialogDescription>
                         A visual journey of your month
                     </DialogDescription>
                 </DialogHeader>
                 <div className="py-6 w-full overflow-hidden">
                     <MonthTimeline monthIndex={currentMonth} logs={logs} onDateClick={handleDateClick} />
                 </div>
             </DialogContent>
        </Dialog>

        {/* Painting Notes Timeline Dialog */}
        <Dialog open={showPaintingTimeline} onOpenChange={setShowPaintingTimeline}>
             <DialogContent className="max-w-5xl w-full">
                 <DialogHeader>
                     <DialogTitle className="flex items-center gap-2">
                         <Palette className="w-5 h-5 text-amber-700" />
                         <span>{t('lang') === 'zh' ? '丙烯画心得时间轴' : 'Painting Notes Timeline'}</span>
                     </DialogTitle>
                     <DialogDescription>
                         {t('lang') === 'zh' ? '回顾你的创作心路历程' : 'A visual journey of your painting notes'}
                     </DialogDescription>
                 </DialogHeader>
                 <div className="py-6 w-full overflow-hidden">
                     <TrackerTimeline 
                         items={paintings} 
                         type="painting" 
                         onItemClick={(index) => {
                             setShowPaintingTimeline(false);
                             openTrackerNoteDialog('painting', index);
                         }} 
                     />
                 </div>
             </DialogContent>
        </Dialog>

        {/* XHS Notes Timeline Dialog */}
        <Dialog open={showXhsTimeline} onOpenChange={setShowXhsTimeline}>
             <DialogContent className="max-w-5xl w-full">
                 <DialogHeader>
                     <DialogTitle className="flex items-center gap-2">
                         <Instagram className="w-5 h-5 text-slate-700" />
                         <span>{t('lang') === 'zh' ? '小红书笔记心得时间轴' : 'XHS Post Notes Timeline'}</span>
                     </DialogTitle>
                     <DialogDescription>
                         {t('lang') === 'zh' ? '回顾你的创作心路历程' : 'A visual journey of your post notes'}
                     </DialogDescription>
                 </DialogHeader>
                 <div className="py-6 w-full overflow-hidden">
                     <TrackerTimeline 
                         items={xhsPosts} 
                         type="redbook" 
                         onItemClick={(index) => {
                             setShowXhsTimeline(false);
                             openTrackerNoteDialog('xhs', index);
                         }} 
                     />
                 </div>
             </DialogContent>
        </Dialog>

        {/* Bilibili Notes Timeline Dialog */}
        <Dialog open={showBilibiliTimeline} onOpenChange={setShowBilibiliTimeline}>
             <DialogContent className="max-w-5xl w-full">
                 <DialogHeader>
                     <DialogTitle className="flex items-center gap-2">
                         <Video className="w-5 h-5 text-pink-600" />
                         <span>{t('lang') === 'zh' ? 'B站视频心得时间轴' : 'Bilibili Video Notes Timeline'}</span>
                     </DialogTitle>
                     <DialogDescription>
                         {t('lang') === 'zh' ? '回顾你的视频创作心路历程' : 'A visual journey of your video notes'}
                     </DialogDescription>
                 </DialogHeader>
                 <div className="py-6 w-full overflow-hidden">
                     <TrackerTimeline 
                         items={bilibiliVideos} 
                         type="redbook" 
                         onItemClick={(index) => {
                             setShowBilibiliTimeline(false);
                             openTrackerNoteDialog('bilibili', index);
                         }} 
                     />
                 </div>
             </DialogContent>
        </Dialog>

        {/* Harvest / Takeaway Dialog */}
        <Dialog open={showTakeawayDialog} onOpenChange={setShowTakeawayDialog}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingTakeaway ? t('harvest.edit') : t('harvest.new')}</DialogTitle>
                    <DialogDescription>
                        {t('harvest.desc')}
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="grid gap-2">
                        <Label htmlFor="category">{t('harvest.category')}</Label>
                        <Input 
                            id="category"
                            placeholder={t('harvest.category.placeholder')}
                            value={takeawayForm.category}
                            onChange={(e) => setTakeawayForm(prev => ({ ...prev, category: e.target.value }))}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="content">{t('harvest.content')}</Label>
                        <Textarea 
                            id="content"
                            placeholder={t('harvest.content.placeholder')}
                            value={takeawayForm.content}
                            onChange={(e) => setTakeawayForm(prev => ({ ...prev, content: e.target.value }))}
                            className="min-h-[100px]"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setShowTakeawayDialog(false)}>{t('log.cancel')}</Button>
                    <Button onClick={saveTakeaway} className="bg-emerald-600 hover:bg-emerald-700 text-white">{t('log.save')}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Daily Log Dialog */}
        <Dialog open={!!selectedDate} onOpenChange={(open) => !open && setSelectedDate(null)}>
          <DialogContent className="sm:max-w-md bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <DialogHeader>
              <DialogTitle className="text-indigo-900 dark:text-indigo-100">{selectedDate}</DialogTitle>
              <DialogDescription>
                {t('log.dialog.title')}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* French Toggle inside Dialog */}
              <div className="flex items-center space-x-3 p-4 border border-indigo-100 dark:border-indigo-900/50 rounded-lg bg-indigo-50/50 dark:bg-indigo-900/20">
                <Checkbox 
                  id="french-mode" 
                  checked={tempLog.french}
                  onCheckedChange={(checked) => setTempLog(prev => ({ ...prev, french: checked as boolean }))}
                  className="data-[state=checked]:bg-indigo-900 border-indigo-300"
                />
                <div className="grid gap-0.5 leading-none">
                  <Label htmlFor="french-mode" className="font-bold text-indigo-900 dark:text-indigo-200">
                    {t('goals.french')}
                  </Label>
                  <p className="text-xs text-indigo-700/70 dark:text-indigo-300/70">
                    {t('goals.french.desc')}
                  </p>
                </div>
              </div>
              
              {/* Mood Input */}
              <div className="grid gap-2">
                <Label htmlFor="log-mood" className="text-slate-700 dark:text-slate-200">{t('log.mood')}</Label>
                <Input 
                  id="log-mood" 
                  placeholder={t('log.mood.placeholder')}
                  value={tempLog.mood || ''}
                  onChange={(e) => setTempLog(prev => ({ ...prev, mood: e.target.value }))}
                  className="bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-900"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="log-content" className="text-slate-700 dark:text-slate-200">{t('log.notes')}</Label>
                <Textarea 
                  id="log-content" 
                  placeholder={t('log.notes.placeholder')}
                  value={tempLog.content}
                  onChange={(e) => setTempLog(prev => ({ ...prev, content: e.target.value }))}
                  className="min-h-[150px] bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-indigo-900"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedDate(null)}>{t('log.cancel')}</Button>
              <Button onClick={saveLog} className="bg-indigo-900 hover:bg-indigo-800 text-white">{t('log.save')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Tracker Note Dialog */}
        <Dialog open={!!editingTrackerNote} onOpenChange={(open) => !open && setEditingTrackerNote(null)}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {editingTrackerNote?.type === 'painting' ? (
                            <><Palette className="w-5 h-5 text-amber-700" /> {t('lang') === 'zh' ? '丙烯画心得' : 'Painting Notes'}</>
                        ) : editingTrackerNote?.type === 'bilibili' ? (
                            <><Video className="w-5 h-5 text-pink-600" /> {t('lang') === 'zh' ? 'B站视频心得' : 'Bilibili Video Notes'}</>
                        ) : (
                            <><Instagram className="w-5 h-5 text-slate-700" /> {t('lang') === 'zh' ? '小红书笔记心得' : 'XHS Post Notes'}</>
                        )}
                    </DialogTitle>
                    <DialogDescription>
                        {t('lang') === 'zh' 
                            ? `第 ${(editingTrackerNote?.index ?? 0) + 1} 个${editingTrackerNote?.type === 'painting' ? '作品' : editingTrackerNote?.type === 'bilibili' ? '视频' : '笔记'}`
                            : `${editingTrackerNote?.type === 'painting' ? 'Painting' : editingTrackerNote?.type === 'bilibili' ? 'Video' : 'Post'} #${(editingTrackerNote?.index ?? 0) + 1}`
                        }
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    {/* Completed Checkbox */}
                    <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                        <Checkbox 
                            id="tracker-completed"
                            checked={editingTrackerNote ? (
                                editingTrackerNote.type === 'painting' 
                                    ? paintings[editingTrackerNote.index]?.completed 
                                    : editingTrackerNote.type === 'bilibili' 
                                        ? bilibiliVideos[editingTrackerNote.index]?.completed 
                                        : xhsPosts[editingTrackerNote.index]?.completed
                            ) : false}
                            onCheckedChange={(checked) => {
                                if (!editingTrackerNote) return;
                                const { type, index } = editingTrackerNote;
                                if (type === 'painting') {
                                    setPaintings(prev => prev.map((item, i) => 
                                        i === index ? { ...item, completed: !!checked } : item
                                    ));
                                } else if (type === 'bilibili') {
                                    setBilibiliVideos(prev => prev.map((item, i) => 
                                        i === index ? { ...item, completed: !!checked } : item
                                    ));
                                } else {
                                    setXhsPosts(prev => prev.map((item, i) => 
                                        i === index ? { ...item, completed: !!checked } : item
                                    ));
                                }
                            }}
                        />
                        <Label htmlFor="tracker-completed" className="text-sm font-medium cursor-pointer">
                            {t('lang') === 'zh' ? '已完成' : 'Completed'}
                        </Label>
                    </div>
                    
                    {/* Notes Textarea */}
                    <div className="space-y-2">
                        <Label htmlFor="tracker-notes" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                            {t('lang') === 'zh' ? '心得体会' : 'Notes & Reflections'}
                        </Label>
                        <Textarea 
                            id="tracker-notes"
                            value={tempTrackerNote}
                            onChange={(e) => setTempTrackerNote(e.target.value)}
                            placeholder={t('lang') === 'zh' ? '写下你的心得体会、感悟、学到的东西...\n\n例如：这次尝试了新的色彩搭配，发现冷暖对比很出效果。' : 'Write your notes, reflections, and learnings...\n\nFor example: Tried new color combinations, found that warm-cool contrasts work really well.'}
                            className="min-h-[200px] text-base leading-relaxed"
                        />
                    </div>

                    {/* Info tip */}
                    <div className="text-xs text-slate-500 dark:text-slate-400 italic">
                        💡 {t('lang') === 'zh' ? '带有心得的格子会有金色标记和光环效果，让你一眼看到哪些有深刻记录' : 'Items with notes will have a golden marker and ring effect for easy visibility'}
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setEditingTrackerNote(null)}>
                        {t('lang') === 'zh' ? '取消' : 'Cancel'}
                    </Button>
                    <Button onClick={saveTrackerNote} className={editingTrackerNote?.type === 'painting' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-slate-700 hover:bg-slate-800'}>
                        {t('lang') === 'zh' ? '保存' : 'Save'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Add Travel Place Dialog */}
        <Dialog open={showAddTravel} onOpenChange={(open) => {
            setShowAddTravel(open);
            if (!open) {
                setNewTravelName('');
                setNewTravelVisited(false);
            }
        }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-indigo-600" />
                        {t('lang') === 'zh' ? '添加旅行地点' : 'Add Travel Destination'}
                    </DialogTitle>
                    <DialogDescription>
                        {t('lang') === 'zh' ? '添加你想去或去过的地方' : 'Add a place you want to visit or have visited'}
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="space-y-2">
                        <Label htmlFor="place-name">
                            {t('lang') === 'zh' ? '地点名称' : 'Place Name'}
                        </Label>
                        <Input 
                            id="place-name"
                            placeholder={t('lang') === 'zh' ? '例如：Paris, France' : 'e.g., Paris, France'}
                            value={newTravelName}
                            onChange={(e) => setNewTravelName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addTravelPlace()}
                        />
                    </div>
                    
                    {/* Visited Checkbox */}
                    <div className="flex items-center space-x-3 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
                        <Checkbox 
                            id="already-visited"
                            checked={newTravelVisited}
                            onCheckedChange={(checked) => setNewTravelVisited(!!checked)}
                        />
                        <div className="grid gap-0.5 leading-none">
                            <Label htmlFor="already-visited" className="text-sm font-medium cursor-pointer">
                                {t('lang') === 'zh' ? '✈️ 我已经去过这里' : '✈️ I have already visited here'}
                            </Label>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                {t('lang') === 'zh' ? '勾选表示这是已访问的地方' : 'Check if this is a place you have visited'}
                            </p>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setShowAddTravel(false)}>
                        {t('lang') === 'zh' ? '取消' : 'Cancel'}
                    </Button>
                    <Button onClick={addTravelPlace} className="bg-indigo-600 hover:bg-indigo-700">
                        {t('lang') === 'zh' ? '添加' : 'Add'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Edit Travel Details Dialog */}
        <Dialog open={!!editingTravel} onOpenChange={(open) => !open && setEditingTravel(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-indigo-600" />
                        {t('lang') === 'zh' ? '编辑旅行详情' : 'Edit Travel Details'}
                    </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="travel-name">{t('lang') === 'zh' ? '地点名称' : 'Place Name'}</Label>
                        <Input 
                            id="travel-name"
                            value={travelForm.name}
                            onChange={(e) => setTravelForm(prev => ({ ...prev, name: e.target.value }))}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="travel-date">{t('lang') === 'zh' ? '日期（可选）' : 'Date (Optional)'}</Label>
                        <Input 
                            id="travel-date"
                            placeholder="YYYY-MM"
                            value={travelForm.date}
                            onChange={(e) => setTravelForm(prev => ({ ...prev, date: e.target.value }))}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="travel-notes">{t('lang') === 'zh' ? '旅行心得' : 'Travel Notes'}</Label>
                        <Textarea 
                            id="travel-notes"
                            placeholder={t('lang') === 'zh' ? '记录你的旅行回忆...' : 'Record your travel memories...'}
                            value={travelForm.notes}
                            onChange={(e) => setTravelForm(prev => ({ ...prev, notes: e.target.value }))}
                            className="min-h-[120px]"
                        />
                    </div>
                </div>
                <DialogFooter className="flex justify-between">
                    <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => {
                            if (editingTravel) {
                                deleteTravelPlace(editingTravel.id);
                                setEditingTravel(null);
                            }
                        }}
                    >
                        <Trash2 className="w-4 h-4 mr-1" />
                        {t('lang') === 'zh' ? '删除' : 'Delete'}
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => setEditingTravel(null)}>
                            {t('lang') === 'zh' ? '取消' : 'Cancel'}
                        </Button>
                        <Button onClick={saveTravelDetails} className="bg-indigo-600 hover:bg-indigo-700">
                            {t('lang') === 'zh' ? '保存' : 'Save'}
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>

      </div>
    </section>
  );
}
