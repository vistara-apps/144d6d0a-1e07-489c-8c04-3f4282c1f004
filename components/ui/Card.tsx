import { cn } from '@/lib/utils';

interface CardProps {
  variant?: 'default' | 'elevated';
  className?: string;
  children: React.ReactNode;
}

export function Card({ variant = 'default', className, children }: CardProps) {
  const baseStyles = 'rounded-xl p-6';
  
  const variants = {
    default: 'glass-card',
    elevated: 'crypto-card shadow-card',
  };
  
  return (
    <div className={cn(baseStyles, variants[variant], className)}>
      {children}
    </div>
  );
}
