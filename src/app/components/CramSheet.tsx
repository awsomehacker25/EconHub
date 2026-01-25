import { BookOpen, FileText } from 'lucide-react';

interface CramSheetProps {
  title: string;
  content: string;
  onBack?: () => void;
}

export default function CramSheet({ title, content, onBack }: CramSheetProps) {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-card border border-border rounded-xl p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <FileText className="size-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          </div>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-8">
          <div className="prose prose-sm max-w-none">
            <div className="text-foreground leading-relaxed whitespace-pre-wrap text-lg">
              {content}
            </div>
          </div>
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
    </div>
  );
}
