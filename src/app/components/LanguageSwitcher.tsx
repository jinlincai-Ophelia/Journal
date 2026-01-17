
import { Button } from "./ui/button";
import { useLanguage } from "../context/LanguageContext";
import { Languages } from "lucide-react";

export function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="fixed top-4 right-4 z-50">
      <Button 
        variant="outline" 
        size="sm" 
        onClick={toggleLanguage}
        className="bg-white/80 dark:bg-black/80 backdrop-blur-sm border-gray-200 dark:border-gray-800 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-all rounded-full"
      >
        <Languages className="w-4 h-4 mr-2" />
        <span className="font-medium text-xs">
          {language === 'en' ? '中文' : 'English'}
        </span>
      </Button>
    </div>
  );
}
