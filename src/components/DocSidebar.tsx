import { useState } from "react";
import { ChevronRight, Database, Code2, BarChart3, Layers, Shield, BookOpen, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Section {
  id: string;
  label: string;
  icon: React.ElementType;
  children?: { id: string; label: string }[];
}

const sections: Section[] = [
  {
    id: "introduction",
    label: "Introduction",
    icon: BookOpen,
  },
  {
    id: "sql",
    label: "Advanced SQL",
    icon: Database,
    children: [
      { id: "sql-foundations", label: "Foundational Syntax" },
      { id: "sql-joins", label: "Joins & Relationships" },
      { id: "sql-ctes", label: "CTEs & Recursion" },
      { id: "sql-windows", label: "Window Functions" },
      { id: "sql-performance", label: "Performance Optimization" },
    ],
  },
  {
    id: "python",
    label: "Python for Analytics",
    icon: Code2,
    children: [
      { id: "python-numpy", label: "NumPy & Vectorization" },
      { id: "python-pandas", label: "Pandas DataFrames" },
      { id: "python-powerbi", label: "Python × Power BI" },
    ],
  },
  {
    id: "powerbi",
    label: "Power BI & DAX",
    icon: BarChart3,
    children: [
      { id: "pq-folding", label: "Query Folding" },
      { id: "dax-engine", label: "DAX Engine" },
      { id: "dax-patterns", label: "Advanced DAX Patterns" },
    ],
  },
  {
    id: "architecture",
    label: "Architecture",
    icon: Layers,
    children: [
      { id: "logic-allocation", label: "Logic Layer Allocation" },
      { id: "star-schema", label: "Star Schema & Tuning" },
      { id: "formulas", label: "Key Formulas" },
    ],
  },
  {
    id: "governance",
    label: "Governance & Security",
    icon: Shield,
    children: [
      { id: "rls", label: "Row-Level Security" },
      { id: "career", label: "Career & Interviews" },
      { id: "future", label: "Future Considerations" },
    ],
  },
];

interface DocSidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function DocSidebar({ activeSection, onNavigate }: DocSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(["sql", "python", "powerbi", "architecture", "governance"]);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleNavigate = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <nav className="space-y-1 py-4">
      {sections.map((section) => (
        <div key={section.id}>
          <button
            onClick={() => {
              if (section.children) toggleExpand(section.id);
              else handleNavigate(section.id);
            }}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              activeSection === section.id
                ? "doc-nav-active doc-highlight"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <section.icon className="h-4 w-4 shrink-0" />
            <span className="flex-1 text-left">{section.label}</span>
            {section.children && (
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  expandedSections.includes(section.id) && "rotate-90"
                )}
              />
            )}
          </button>
          {section.children && expandedSections.includes(section.id) && (
            <div className="ml-6 mt-0.5 space-y-0.5 border-l border-border pl-3">
              {section.children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => handleNavigate(child.id)}
                  className={cn(
                    "block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors",
                    activeSection === child.id
                      ? "doc-nav-active doc-highlight font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {child.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card lg:hidden"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-full w-64 border-r border-border bg-card overflow-y-auto scrollbar-thin transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-4">
          <Database className="h-5 w-5 doc-highlight" />
          <span className="text-sm font-semibold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Analytics Engineering
          </span>
        </div>
        <div className="px-2">{sidebarContent}</div>
      </aside>
    </>
  );
}
