import { Target, Brain, Users, Calculator } from 'lucide-react';

export function QuickActions() {
  const actions = [
    { 
      icon: <Target className="size-5" />, 
      label: 'Practice Quiz',
      description: 'Test your knowledge',
      color: 'bg-blue-50 text-blue-600'
    },
    { 
      icon: <Brain className="size-5" />, 
      label: 'Study Guide',
      description: 'Review concepts',
      color: 'bg-green-50 text-green-600'
    },
    { 
      icon: <Calculator className="size-5" />, 
      label: 'Problem Sets',
      description: 'Practice problems',
      color: 'bg-purple-50 text-purple-600'
    },
    { 
      icon: <Users className="size-5" />, 
      label: 'Study Groups',
      description: 'Join discussions',
      color: 'bg-orange-50 text-orange-600'
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action, index) => (
        <button
          key={index}
          className="bg-card border border-border rounded-lg p-4 hover:border-primary/30 hover:shadow-md transition-all text-left group"
        >
          <div className={`inline-flex p-2.5 rounded-lg ${action.color} mb-3`}>
            {action.icon}
          </div>
          <h4 className="mb-1 text-foreground">{action.label}</h4>
          <p className="text-xs text-muted-foreground">{action.description}</p>
        </button>
      ))}
    </div>
  );
}
