import { overlay } from 'overlay-kit';
import React from 'react';

import { Dialog } from '@/components/Dialog';

interface UseAlertDialogOpenProps {
  closeableWithOutside?: boolean;
  closeButton?: boolean;
  content: {
    description: React.ReactNode;
    icon: React.ReactNode;
    title: string;
  };
  primaryButtonText?: string;
}

export const useAlertDialog = () => {
  const open = async ({
    content,
    closeableWithOutside,
    primaryButtonText,
  }: UseAlertDialogOpenProps) =>
    await overlay.openAsync<boolean>(({ isOpen, close }) => {
      const closeAsTrue = () => close(true);
      const closeAsFalse = () => close(false);

      const renderAnyButton = !!primaryButtonText;

      return (
        <Dialog closeableWithOutside={closeableWithOutside} onClose={closeAsFalse} open={isOpen}>
          <Dialog.Content>
            <div className="flex w-full flex-col items-center gap-6">
              <div>{content.icon}</div>
              <div className="text-center text-xl leading-[1] font-bold">{content.title}</div>
              <div className="text-neutralMuted text-center text-[13px]">{content.description}</div>
            </div>
          </Dialog.Content>
          {renderAnyButton && (
            <Dialog.ButtonGroup>
              {!!primaryButtonText && (
                <Dialog.Button onClick={closeAsTrue}>{primaryButtonText}</Dialog.Button>
              )}
            </Dialog.ButtonGroup>
          )}
        </Dialog>
      );
    });

  return open;
};
