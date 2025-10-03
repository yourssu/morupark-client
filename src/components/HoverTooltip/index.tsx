import * as Tooltip from '@radix-ui/react-tooltip';

import { cn } from '@/utils/dom';

interface Props {
  content: React.ReactNode;
  contentProps?: React.ComponentProps<typeof Tooltip.Content>;
  disableHoverableContent?: boolean;
}

export const HoverTooltip = ({
  children,
  content,
  contentProps,
  disableHoverableContent,
}: React.PropsWithChildren<Props>) => {
  const { className, sideOffset, ...otherContentProps } = contentProps ?? {};

  return (
    <Tooltip.Provider
      delayDuration={0}
      disableHoverableContent={disableHoverableContent}
      skipDelayDuration={0}
    >
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            {...otherContentProps}
            className={cn(
              'z-20 max-w-[280px] rounded-[10px] bg-white p-5 text-[13px] shadow-[0_0_10px_rgba(0,0,0,0.2)]',
              className,
            )}
            sideOffset={sideOffset ?? 10}
          >
            {content}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
};
