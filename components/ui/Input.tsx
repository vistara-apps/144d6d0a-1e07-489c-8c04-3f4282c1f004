import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'withIcon';
  icon?: React.ReactNode;
}

export function Input({ variant = 'default', icon, className, ...props }: InputProps) {
  const baseStyles = 'w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent';
  
  if (variant === 'withIcon' && icon) {
    return (
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        <input
          className={cn(baseStyles, 'pl-10', className)}
          {...props}
        />
      </div>
    );
  }
  
  return (
    <input
      className={cn(baseStyles, className)}
      {...props}
    />
  );
}
