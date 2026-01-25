import { useState } from 'react';
import { BookOpen, Download, Printer, ChevronDown, ChevronUp } from 'lucide-react';
import jsPDF from 'jspdf';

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

  const handlePrint = () => {
    // Temporarily expand all sections for printing
    const originalExpanded = new Set(expandedSections);
    setExpandedSections(new Set(sections.map((_, i) => i)));
    
    // Wait for state update and DOM rendering
    setTimeout(() => {
      window.print();
      
      // Restore original state after printing
      setTimeout(() => {
        setExpandedSections(originalExpanded);
      }, 100);
    }, 100);
  };

  const handleDownloadPDF = async () => {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;
    let yPosition = margin;

    // Helper function to add text with word wrapping
    const addText = (text: string, fontSize: number = 12, fontWeight: 'normal' | 'bold' = 'normal', indent: number = 0) => {
      pdf.setFontSize(fontSize);
      pdf.setFont('helvetica', fontWeight);
      
      const lines = pdf.splitTextToSize(text, maxWidth - indent);
      
      lines.forEach((line: string) => {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(line, margin + indent, yPosition);
        yPosition += fontSize * 0.4; // Line height
      });
      
      yPosition += 5; // Extra space after paragraph
    };

    // Title
    addText(title, 20, 'bold');
    yPosition += 10;

    // Description
    addText(description, 12);
    yPosition += 10;

    // Table of Contents
    addText('Table of Contents', 16, 'bold');
    yPosition += 5;
    
    sections.forEach((section, index) => {
      const tocText = `${index + 1}. ${section.title} (${section.notes.length} ${section.notes.length === 1 ? 'topic' : 'topics'})`;
      addText(tocText, 11, 'normal', 10);
    });
    
    yPosition += 10;

    // Content
    sections.forEach((section, index) => {
      // Section header
      if (yPosition > pageHeight - margin - 30) {
        pdf.addPage();
        yPosition = margin;
      }
      
      addText(`${index + 1}. ${section.title}`, 16, 'bold');
      yPosition += 5;

      // Section content
      section.notes.forEach((note) => {
        if (yPosition > pageHeight - margin - 20) {
          pdf.addPage();
          yPosition = margin;
        }
        
        // Note title
        addText(note.title, 14, 'bold', 10);
        
        // Note content
        const contentLines = note.content.split('\n');
        contentLines.forEach(line => {
          if (line.trim()) {
            addText(line.trim(), 11, 'normal', 15);
          }
        });
        
        yPosition += 5; // Space between notes
      });
      
      yPosition += 10; // Space between sections
    });

    pdf.save(`${title.replace(/\s+/g, '_')}_Study_Guide.pdf`);
  };

  return (
    <div className="max-w-5xl mx-auto study-guide-content">
      {/* Header */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
          <BookOpen className="size-10 text-primary flex-shrink-0" />
        </div>

        <div className="flex items-center gap-2 no-print">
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
            onClick={handlePrint}
            className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors text-sm flex items-center gap-2 ml-auto"
          >
            <Printer className="size-4" />
            Print
          </button>
          <button
            onClick={handleDownloadPDF}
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
        <div className="text-center mt-6 no-print">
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
