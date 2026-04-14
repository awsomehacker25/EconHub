import { ChevronRight, Award } from 'lucide-react';
import { StarRating } from './ui/star-rating';

interface CourseCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  progress?: number;
  lessonCount: number;
  color: string;
  rating?: number;
  onClick?: () => void;
}

export function CourseCard({ title, description, icon, progress, lessonCount, color, rating, onClick }: CourseCardProps) {
  return (
    <div 
      className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:border-primary/30 group cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
        {progress !== undefined && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Award className="size-4" />
            <span>{progress}%</span>
          </div>
        )}
      </div>
      
      <h3 className="mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{description}</p>
      
      {rating !== undefined && (
        <div className="mb-3">
          <StarRating rating={rating} readonly size="sm" showValue />
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{lessonCount} lessons</span>
        <button className="flex items-center gap-1 text-sm text-primary group-hover:gap-2 transition-all">
          {progress && progress > 0 ? 'Continue' : 'Start'}
          <ChevronRight className="size-4" />
        </button>
      </div>
      
      {progress !== undefined && (
        <div className="mt-4 h-1.5 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
