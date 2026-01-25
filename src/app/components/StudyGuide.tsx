import { useState } from 'react';
import { BookOpen, Download, Printer, ChevronDown, ChevronUp } from 'lucide-react';

interface StudyNote {
  title: string;
  content: string;
}

interface StudyGuideSection {
  title: string;
  notes: StudyNote[];
}

interface StudyGuideProps {
  title: string;
  description: string;
  sections: StudyGuideSection[];
  onBack?: () => void;
}

export default function StudyGuide({ title, description, sections, onBack }: StudyGuideProps) {
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]));

  const toggleSection = (index: number) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSections(newExpanded);
  };

  const expandAll = () => {
    setExpandedSections(new Set(sections.map((_, i) => i)));
  };

  const collapseAll = () => {
    setExpandedSections(new Set());
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
          <BookOpen className="size-10 text-primary flex-shrink-0" />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={expandAll}
            className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors text-sm flex items-center gap-2"
          >
            <ChevronDown className="size-4" />
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors text-sm flex items-center gap-2"
          >
            <ChevronUp className="size-4" />
            Collapse All
          </button>
          <button
            className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors text-sm flex items-center gap-2 ml-auto"
          >
            <Printer className="size-4" />
            Print
          </button>
          <button
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm flex items-center gap-2"
          >
            <Download className="size-4" />
            Download PDF
          </button>
        </div>
      </div>

      {/* Table of Contents */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <h2 className="text-xl font-bold mb-4 text-foreground">Table of Contents</h2>
        <div className="space-y-2">
          {sections.map((section, index) => (
            <button
              key={index}
              onClick={() => toggleSection(index)}
              className="block w-full text-left px-4 py-2 hover:bg-accent rounded-lg transition-colors"
            >
              <span className="text-primary font-medium">{index + 1}. </span>
              <span className="text-foreground">{section.title}</span>
              <span className="text-muted-foreground text-sm ml-2">
                ({section.notes.length} {section.notes.length === 1 ? 'topic' : 'topics'})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {sections.map((section, sectionIndex) => {
          const isExpanded = expandedSections.has(sectionIndex);
          
          return (
            <div key={sectionIndex} className="bg-card border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => toggleSection(sectionIndex)}
                className="w-full flex items-center justify-between p-6 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center size-10 bg-primary text-primary-foreground rounded-full font-bold">
                    {sectionIndex + 1}
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-foreground">{section.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {section.notes.length} {section.notes.length === 1 ? 'topic' : 'topics'}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`size-6 text-muted-foreground transition-transform ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isExpanded && (
                <div className="border-t border-border p-6 bg-background/50">
                  <div className="space-y-6">
                    {section.notes.map((note, noteIndex) => (
                      <div key={noteIndex} className="border-l-4 border-primary pl-6">
                        <h4 className="text-lg font-semibold text-foreground mb-3">
                          {note.title}
                        </h4>
                        <div className="prose prose-sm max-w-none">
                          <div className="text-foreground leading-relaxed whitespace-pre-wrap">
                            {note.content}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {onBack && (
        <div className="text-center mt-6">
          <button
            onClick={onBack}
            className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
          >
            Back to Menu
          </button>
        </div>
      )}
    </div>
  );
}
