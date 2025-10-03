import { useStep } from '@stackflow/react';
import { useActivity, useFlow, useStepFlow } from '@stackflow/react/future';

import type { ActivityName } from '@/stackflow/metadata';

import { cn } from '@/utils/dom';

const CloseButton = ({
  children,
  className,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const { isRoot, name: activityName } = useActivity();
  const { pop } = useFlow();
  const step = useStep();
  const { popStep } = useStepFlow(activityName as ActivityName);

  const isAnyStepPushed = !!step;
  const hideBackButton = isRoot && !isAnyStepPushed;

  const handleClickBackButton = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isAnyStepPushed) {
      popStep();
      return;
    }
    pop();
    onClick?.(e);
  };

  return (
    <button
      className={cn(hideBackButton && 'invisible', className)}
      onClick={handleClickBackButton}
      {...props}
    >
      {children}
    </button>
  );
};

const Title = ({ children, className }: React.PropsWithChildren<{ className?: string }>) => {
  return <div className={cn('text-lg font-semibold', className)}>{children}</div>;
};

export const BaseAppBar = ({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) => {
  return (
    <div className="w-full px-2.5 py-3">
      <div
        className={cn('grid w-full grid-cols-[28px_1fr_28px] items-center gap-4 px-2.5', className)}
      >
        {children}
      </div>
    </div>
  );
};

BaseAppBar.CloseButton = CloseButton;
BaseAppBar.Title = Title;
