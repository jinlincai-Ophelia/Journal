import { Hero } from "./components/Hero";
import { Timeline } from "./components/Timeline";
import { Goals } from "./components/Goals";
import { Outlook } from "./components/Outlook";
import { Footer } from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";
import { LanguageSwitcher } from "./components/LanguageSwitcher";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0B0F19] font-sans text-slate-900 dark:text-slate-100 selection:bg-indigo-200 dark:selection:bg-indigo-900 selection:text-indigo-900 dark:selection:text-indigo-100">
        <LanguageSwitcher />
        {/* Main Application Structure */}
        <Hero />
        <main className="space-y-0">
          <Goals />
          <Outlook />
          {/* Timeline moved to bottom as it represents the past */}
          <Timeline />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}