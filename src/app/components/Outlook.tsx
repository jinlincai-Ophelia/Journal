
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { Button } from "./ui/button";

export function Outlook() {
  const { t } = useLanguage();

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle Grain or Noise could be added here */}
      
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <span className="inline-block mb-6 text-[10px] md:text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase">
            {t('outlook.tag')}
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary mb-8 leading-[0.9]">
            Refuse to be <span className="italic font-light opacity-80">Lost.</span>
          </h2>
          <div className="w-12 h-px bg-primary/20 mx-auto mb-8"></div>
          <p className="text-lg md:text-xl text-muted-foreground font-serif leading-relaxed italic">
            {t('outlook.description')}
          </p>
        </motion.div>

        {/* Editorial Values Section - No Cards, Just Typography */}
        <div className="grid md:grid-cols-3 gap-12 md:gap-0 border-t border-b border-primary/10">
          
          {/* Courage */}
          <motion.div 
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="group py-12 md:px-8 flex flex-col items-center text-center md:border-r border-primary/10 last:border-r-0"
          >
            <span className="text-xs font-sans tracking-widest uppercase text-muted-foreground/60 mb-4 group-hover:text-primary transition-colors">01</span>
            <h3 className="text-3xl md:text-4xl font-serif text-primary mb-4 italic group-hover:scale-105 transition-transform duration-500">
              {t('outlook.courage.title')}
            </h3>
            <p className="text-sm font-sans text-muted-foreground max-w-[200px] leading-relaxed">
               {t('outlook.courage.desc')}
            </p>
          </motion.div>

          {/* Action */}
          <motion.div 
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="group py-12 md:px-8 flex flex-col items-center text-center md:border-r border-primary/10"
          >
            <span className="text-xs font-sans tracking-widest uppercase text-muted-foreground/60 mb-4 group-hover:text-primary transition-colors">02</span>
            <h3 className="text-3xl md:text-4xl font-serif text-primary mb-4 italic group-hover:scale-105 transition-transform duration-500">
              {t('outlook.action.title')}
            </h3>
            <p className="text-sm font-sans text-muted-foreground max-w-[200px] leading-relaxed">
               {t('outlook.action.desc')}
            </p>
          </motion.div>

          {/* Resilience */}
          <motion.div 
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="group py-12 md:px-8 flex flex-col items-center text-center"
          >
            <span className="text-xs font-sans tracking-widest uppercase text-muted-foreground/60 mb-4 group-hover:text-primary transition-colors">03</span>
            <h3 className="text-3xl md:text-4xl font-serif text-primary mb-4 italic group-hover:scale-105 transition-transform duration-500">
              {t('outlook.resilience.title')}
            </h3>
            <p className="text-sm font-sans text-muted-foreground max-w-[200px] leading-relaxed">
               {t('outlook.resilience.desc')}
            </p>
          </motion.div>
        </div>

        {/* Minimal Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <Button 
            variant="ghost"
            className="group text-primary hover:text-primary hover:bg-transparent p-0 text-sm tracking-[0.2em] uppercase font-bold relative"
          >
            <span className="relative z-10">{t('outlook.button')}</span>
            <span className="absolute bottom-0 left-0 w-full h-px bg-primary scale-x-100 group-hover:scale-x-0 transition-transform origin-right duration-500"></span>
            <span className="absolute bottom-0 left-0 w-full h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></span>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
