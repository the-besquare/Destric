import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface DestricCardBaseProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
}

const DestricCardBase = React.forwardRef<HTMLDivElement, DestricCardBaseProps>(
  ({ className, children, hoverable = false, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={hoverable ? { y: -2, transition: { duration: 0.15 } } : {}}
        className={cn(
          'rounded-16 bg-white p-16 shadow-sm border border-surface-100 dark:bg-surface-900 dark:border-surface-800 transition-shadow',
          hoverable && 'hover:shadow-md cursor-pointer',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
DestricCardBase.displayName = 'DestricCardBase';

export { DestricCardBase };
