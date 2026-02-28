import { useState, useEffect } from "react";
import { DocSidebar } from "@/components/DocSidebar";
import { DocContent } from "@/components/DocContent";
import { ThemeToggle } from "@/components/ThemeToggle";

const Index = () => {
  const [activeSection, setActiveSection] = useState("introduction");

  const handleNavigate = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <DocSidebar activeSection={activeSection} onNavigate={handleNavigate} />
      
      {/* Header */}
      <header className="fixed right-0 top-0 z-30 flex items-center justify-end border-b border-border bg-background/80 backdrop-blur-sm px-6 py-3 lg:left-64">
        <ThemeToggle />
      </header>

      {/* Main content */}
      <main className="lg:ml-64 pt-16 px-6 pb-20 md:px-12 lg:px-16 max-w-4xl">
        <DocContent />
      </main>
    </div>
  );
};

export default Index;
