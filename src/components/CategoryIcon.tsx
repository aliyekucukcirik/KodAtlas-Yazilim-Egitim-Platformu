import React from 'react';
import {
  Cpu,
  Code2,
  Globe,
  Database,
  Server,
  Layers,
  Smartphone,
  Brain,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';

export const CategoryIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'Database':
      return <Database className={className} />;
    case 'Server':
      return <Server className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'Brain':
      return <Brain className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    default:
      return <BookOpen className={className} />;
  }
};
