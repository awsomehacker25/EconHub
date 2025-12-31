import { Download } from 'lucide-react';

interface ResourceCardProps {
  title: string;
  type: string;
  icon: React.ReactNode;
  downloads?: number;
  iconColor: string;
}

export function ResourceCard({ title, type, icon, downloads, iconColor }: ResourceCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:border-primary/30 transition-all group cursor-pointer">
      <div className="flex items-start gap-3">
        <div className={`p-2.5 rounded-lg ${iconColor} flex-shrink-0`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="mb-1 text-foreground truncate">{title}</h4>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>{type}</span>
            {downloads !== undefined && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Download className="size-3" />
                  {downloads}
                </span>
              </>
            )}
          </div>
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-muted rounded-lg">
          <Download className="size-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
