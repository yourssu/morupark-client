import { tv } from 'tailwind-variants';

import { cn } from '@/utils/dom';

interface DisplayChipProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'active' | 'default';
}

const chip = tv({
  base: 'inline-flex items-center rounded-[5px] p-[5px] text-[11px] font-semibold',
  variants: {
    variant: {
      active: 'bg-bg-chipActive text-text-chipActive',
      default: 'bg-bg-chipDefault text-text-chipDefault',
    },
  },
});

export const DisplayChip = ({
  children,
  className,
  variant = 'default',
  ...props
}: DisplayChipProps) => {
  return (
    <div className={cn(chip({ variant }), className)} {...props}>
      {children}
    </div>
  );
};
