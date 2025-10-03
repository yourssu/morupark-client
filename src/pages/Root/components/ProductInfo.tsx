import { DisplayChip } from '@/components/DisplayChip';
import { IcHeart } from '@/components/Icons/IcHeart';
import { IcShare } from '@/components/Icons/IcShare';

export const ProductInfo = () => {
  return (
    <div className="flex w-full flex-col gap-3 px-3.5 py-4.5">
      <div className="flex justify-between">
        <div className="flex gap-2">
          <DisplayChip variant="active">단독판매</DisplayChip>
          <DisplayChip>안심판매</DisplayChip>
          <DisplayChip>예매대기</DisplayChip>
        </div>
        <div className="text-neutralMuted flex items-center gap-[5px]">
          <IcHeart height={24} width={24} />
          <IcShare height={24} width={24} />
        </div>
      </div>
      <h2 className="text-2xl leading-[1] font-bold">2025 김동률 콘서트 '산책'</h2>
      <div className="text-neutralSubtle text-xs font-medium">
        콘서트 · 130분 · 8세이상 관람가능
      </div>
    </div>
  );
};
