
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center bg-transparent px-4 overflow-hidden">
      {/* Subtle Grain/Texture could be added here via CSS, keeping it clean for now */}
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 mb-8 text-xs font-semibold tracking-[0.2em] text-primary/70 uppercase border border-primary/10 rounded-full">
             2022 — 2027
          </span>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium tracking-tight text-primary mb-10 leading-[0.9]">
            {t('hero.title.prefix')} <br className="hidden md:block" />
            <span className="italic">
               Future.
            </span>
          </h1>

          <div className="max-w-4xl mx-auto mb-12 px-4">
             <p className="text-lg md:text-3xl font-serif italic text-muted-foreground leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
               {t('hero.quote')}
             </p>
          </div>

          <p className="text-sm md:text-base font-sans text-muted-foreground max-w-lg mx-auto leading-relaxed mb-16 tracking-wide">
            {t('hero.description')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll</span>
          <div className="w-px h-16 bg-primary/20"></div>
        </motion.div>
      </div>
    </section>
  );
}
