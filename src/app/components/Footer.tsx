
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="py-12 bg-white dark:bg-black border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 text-center">
        <p className="text-slate-500 dark:text-slate-400 font-medium mb-2">
           Created with <span className="text-indigo-900 dark:text-indigo-400">Resilience</span> & <span className="text-indigo-900 dark:text-indigo-400">Hope</span>.
        </p>
        <p className="text-sm text-slate-400 dark:text-slate-600">
          {t('footer.text')}
        </p>
      </div>
    </footer>
  );
}
