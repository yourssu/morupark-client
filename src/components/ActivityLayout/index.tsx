import { AppScreen } from '@stackflow/plugin-basic-ui';

import { cn } from '@/utils/dom';

const Header = ({ children }: React.PropsWithChildren<unknown>) => {
  return (
    <div className="sticky top-0 z-[100] w-full bg-white px-[37.5px] pt-6 pb-4">{children}</div>
  );
};

const Body = ({ children, className }: React.PropsWithChildren<{ className?: string }>) => {
  return (
    <div
      className={cn('flex w-full flex-[1_1_0] flex-col items-center px-[37.5px] py-6', className)}
    >
      {children}
    </div>
  );
};

const Footer = ({ children }: React.PropsWithChildren<unknown>) => {
  return (
    <div className="sticky bottom-0 z-[100] w-full bg-white px-[37.5px] pt-4 pb-6">{children}</div>
  );
};

const ScrollArea = ({ children, className }: React.PropsWithChildren<{ className?: string }>) => {
  return (
    <div className="h-dvh w-full overflow-y-hidden" data-activity-scroll-area>
      <div
        className={cn(
          'flex size-full flex-col items-center overflow-y-scroll overscroll-none',
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
};

export const ActivityLayout = ({ children }: React.PropsWithChildren<unknown>) => {
  return <AppScreen preventSwipeBack>{children}</AppScreen>;
};

ActivityLayout.Header = Header;
ActivityLayout.Footer = Footer;
ActivityLayout.Body = Body;
ActivityLayout.ScrollArea = ScrollArea;
