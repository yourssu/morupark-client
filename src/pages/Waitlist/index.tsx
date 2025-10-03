import { ActivityLayout } from '@/components/ActivityLayout';
import { BaseAppBar } from '@/components/AppBar/BaseAppBar';
import { Divider } from '@/components/Divider';
import { HoverTooltip } from '@/components/HoverTooltip';
import { IcAlertTriangle } from '@/components/Icons/IcAlertTriangle';
import { IcClose } from '@/components/Icons/IcClose';
import { IcQuestionMarkCircle } from '@/components/Icons/IcQuestionMarkCircle';
import { useAlertDialog } from '@/hooks/useAlertDialog';

export const WaitlistActivity = () => {
  const open = useAlertDialog();

  const onAlertButtonClick = async () => {
    open({
      content: {
        title: '대기열 참여 실패',
        description: (
          <div className="leading-[24px]">
            현재 접속자가 많아 대기열 참여가 불가능합니다.
            <br />
            잠시 후 다시 시도해 주세요.
          </div>
        ),
        icon: (
          <div className="text-[#ffc107]">
            <IcAlertTriangle height={100} width={100} />
          </div>
        ),
      },
      primaryButtonText: '확인',
    });
  };

  return (
    <ActivityLayout>
      <ActivityLayout.ScrollArea>
        <ActivityLayout.Header>
          <BaseAppBar>
            <button onClick={onAlertButtonClick}>⚠️</button>
            <BaseAppBar.Title />
            <BaseAppBar.CloseButton>
              <IcClose height={28} width={28} />
            </BaseAppBar.CloseButton>
          </BaseAppBar>
        </ActivityLayout.Header>

        <ActivityLayout.Body className="px-5">
          <div className="w-full">
            <div className="mb-3 text-xl font-semibold">
              <div>접속 인원이 많아 대기 중입니다.</div>
              <div className="text-bluePrimary">조금만 기다려주세요.</div>
            </div>
            <div className="text-neutralMuted text-sm">2025 모루파크</div>
          </div>

          <div className="flex w-full flex-[1_1_0] flex-col justify-center">
            <div className="mb-4 flex flex-col items-center rounded-2xl px-6 pt-7 pb-5 shadow-[0_0_10px_rgba(0,0,0,0.2)]">
              <div className="flex w-full flex-col items-center gap-4">
                <div className="text-center">
                  <div className="text-[15px] font-semibold">나의 대기순서</div>
                  <div className="text-[54px] leading-[1] font-bold">5,386</div>
                </div>

                <div className="relative w-full">
                  <div className="bg-bg-progressThumb absolute inset-0 rounded-full" />
                  <div
                    className="bg-bluePrimary relative z-10 h-[28px] rounded-full"
                    style={{ width: '50%' }}
                  />
                </div>

                <div className="text-neutralMuted text-[13px] font-medium">예상 대기시간: 7분</div>
              </div>

              <Divider className="my-4" />

              <div className="flex w-full flex-col gap-1">
                <div className="flex w-full items-center justify-between text-sm">
                  <div className="text-neutralSubtle">현재 대기인원</div>
                  <div className="font-bold">83,136명</div>
                </div>
                <div className="flex w-full items-center justify-between text-sm">
                  <div className="text-neutralSubtle flex items-center gap-0.5">
                    예매율
                    <HoverTooltip
                      content="예매율은 예매 가능한 전체 티켓 중 결제 완료된 비율입니다. 현재 결제 진행 중인 티켓이 있어 실제 선택 가능한 티켓수(잔여석)는 더 적을 수 있습니다."
                      contentProps={{
                        side: 'bottom',
                        className: 'text-neutralSubtle',
                      }}
                    >
                      <IcQuestionMarkCircle height={16} width={16} />
                    </HoverTooltip>
                  </div>
                  <div className="font-bold">85%</div>
                </div>
              </div>
            </div>

            <ul className="text-neutralMuted text-xs">
              <li className="mb-1">잠시만 기다려주시면, 예매하기 페이지로 연결됩니다.</li>
              <li className="mb-1">
                새로고침 하거나 재접속 하시면 대기순서가 초기화 되어 대기시간이 더 길어집니다.
              </li>
            </ul>
          </div>
        </ActivityLayout.Body>
      </ActivityLayout.ScrollArea>
    </ActivityLayout>
  );
};
