import * as DialogPrimitive from '@radix-ui/react-dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { Button } from '@/components/Button';
import { cn } from '@/utils/dom';

interface DialogProps {
  closeableWithOutside?: boolean;
  contentProps?: DialogPrimitive.DialogContentProps;
  onClose: () => void;
  open: boolean;
}

const Content = ({ children, className }: React.PropsWithChildren<{ className?: string }>) => {
  return <div className={cn('flex flex-col px-3 py-6 text-sm', className)}>{children}</div>;
};

const ButtonGroup = ({ children }: React.PropsWithChildren<unknown>) => {
  return <div className="flex w-full justify-end gap-1 px-3 pb-4">{children}</div>;
};

export const Dialog = ({
  onClose,
  open,
  closeableWithOutside,
  children,
  contentProps = {},
}: React.PropsWithChildren<DialogProps>) => {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      containerRef.current =
        document.body.querySelector<HTMLElement>('[data-app-container]') ?? document.body;
    }
  }, []);

  const onCloseWithOutside = (e: Event) => {
    if (!closeableWithOutside) {
      e.preventDefault();
    }
  };

  return (
    <DialogPrimitive.Root onOpenChange={(v) => !v && onClose()} open={open}>
      <AnimatePresence>
        {open && (
          // forceMount: 이게 있어야 exit 애니메이션이 제대로 작동해요.
          <DialogPrimitive.Portal container={containerRef.current} forceMount>
            <DialogPrimitive.Overlay className="absolute inset-0 z-50">
              <motion.div
                animate="animate"
                className="size-full bg-[rgba(0,0,0,0.55)] backdrop-blur-md"
                exit="initial"
                initial="initial"
                transition={{
                  duration: 0.25,
                  ease: [0.25, 0.1, 0.25, 1], // timing-function: ease
                }}
                variants={{
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                }}
              />
            </DialogPrimitive.Overlay>
            <DialogPrimitive.Content
              {...contentProps}
              className="absolute top-1/2 left-1/2 z-50 flex size-fit -translate-1/2 items-center justify-center overflow-y-auto p-4"
              onInteractOutside={onCloseWithOutside}
              onPointerDownOutside={onCloseWithOutside}
            >
              <motion.div
                animate="animate"
                className="shadow-dialog max-h-full w-screen max-w-[343px] overflow-y-auto rounded-[10px] bg-white will-change-transform"
                exit="initial"
                initial="initial"
                transition={{
                  duration: 0.25,
                  ease: [0.25, 0.1, 0.25, 1], // timing-function: ease
                }}
                variants={{
                  initial: { opacity: 0, scale: 0.7 },
                  animate: { opacity: 1, scale: 1 },
                }}
              >
                <VisuallyHidden>
                  <DialogPrimitive.Title />
                  <DialogPrimitive.Description />
                  <DialogPrimitive.Close />
                </VisuallyHidden>
                {children}
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
};

Dialog.Content = Content;
Dialog.ButtonGroup = ButtonGroup;
Dialog.Button = Button;
