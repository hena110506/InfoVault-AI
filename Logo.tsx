import { ShieldCheck } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const iconSizes = { sm: 'h-5 w-5', md: 'h-7 w-7', lg: 'h-10 w-10' };
  const containerSizes = { sm: 'h-8 w-8', md: 'h-10 w-10', lg: 'h-14 w-14' };
  const textSizes = { sm: 'text-sm', md: 'text-lg', lg: 'text-2xl' };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div
        className={`relative ${containerSizes[size]} flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/30`}
      >
        <ShieldCheck className={`${iconSizes[size]} text-white`} />
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`${textSizes[size]} font-bold tracking-tight text-slate-900 dark:text-white`}>
            InfoVault<span className="text-primary-600 dark:text-primary-400">-AI</span>
          </span>
          {size !== 'sm' && (
            <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
              Certificate & Information Vault
            </span>
          )}
        </div>
      )}
    </div>
  );
}
