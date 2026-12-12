import {
  AlertTriangle,
  Car,
  Droplets,
  Flame,
  Layers,
  Lightbulb,
  Search,
  ShieldCheck,
  Sprout,
  Trees,
  Wrench,
  Zap,
} from 'lucide-react';
import {TradeService} from '../types';

interface TradeIconProps {
  name: TradeService['iconName'];
  className?: string;
}

export function TradeIcon({name, className = 'w-5 h-5'}: TradeIconProps) {
  switch (name) {
    case 'trees':
      return <Trees className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'sprout':
      return <Sprout className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'alert':
      return <AlertTriangle className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'car':
      return <Car className={className} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'shield':
    default:
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
