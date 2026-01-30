import { Target, Brain, Users, Calculator, BookOpen, MessageCircle, Calendar, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export function QuickActions() {
  const actions = [
    { 
      icon: <BookOpen className="size-5" />, 
      label: 'Browse Courses',
      description: 'Explore available courses',
      color: 'bg-blue-50 text-blue-600',
      link: '/courses'
    },
    { 
      icon: <Target className="size-5" />, 
      label: 'Practice Quiz',
      description: 'Test your knowledge',
      color: 'bg-green-50 text-green-600',
      link: '/courses' // Could link to a quiz page if exists
    },
    { 
      icon: <FileText className="size-5" />, 
      label: 'Study Resources',
      description: 'Access study materials',
      color: 'bg-purple-50 text-purple-600',
      link: '/resources'
    },
    { 
      icon: <MessageCircle className="size-5" />, 
      label: 'Community',
      description: 'Join discussions',
      color: 'bg-orange-50 text-orange-600',
      link: '/community'
    },
    { 
      icon: <Calendar className="size-5" />, 
      label: 'Study Schedule',
      description: 'Manage your sessions',
      color: 'bg-pink-50 text-pink-600',
      link: '/schedule'
    },
    { 
      icon: <Calculator className="size-5" />, 
      label: 'AP Score Calculator',
      description: 'Calculate your scores',
      color: 'bg-indigo-50 text-indigo-600',
      link: '/ap-micro' // Link to AP Micro page
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {actions.map((action, index) => (
        <Link
          key={index}
          to={action.link}
          className="bg-card border border-border rounded-lg p-4 hover:border-primary/30 hover:shadow-md transition-all text-left group block"
        >
          <div className={`inline-flex p-2.5 rounded-lg ${action.color} mb-3`}>
            {action.icon}
          </div>
          <h4 className="mb-1 text-foreground">{action.label}</h4>
          <p className="text-xs text-muted-foreground">{action.description}</p>
        </Link>
      ))}
    </div>
  );
}
