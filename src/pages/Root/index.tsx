import { useFlow } from '@stackflow/react/future';

import { ActivityLayout } from '@/components/ActivityLayout';
import { BaseAppBar } from '@/components/AppBar/BaseAppBar';
import { Button } from '@/components/Button';
import { Divider } from '@/components/Divider';
import { IcArrowsChevronLeft } from '@/components/Icons/IcArrowsChevronLeft';
import { IcSearch } from '@/components/Icons/IcSearch';
import { ProductDetailList } from '@/pages/Root/components/ProductDetailList';
import { ProductInfo } from '@/pages/Root/components/ProductInfo';
import { ProductThumbnail } from '@/pages/Root/components/ProductThumbnail';

export const RootActivity = () => {
  const { push } = useFlow();

  return (
    <ActivityLayout>
      <ActivityLayout.ScrollArea>
        <ActivityLayout.Header>
          <BaseAppBar>
            <BaseAppBar.CloseButton>
              <IcArrowsChevronLeft height={28} width={28} />
            </BaseAppBar.CloseButton>
            <BaseAppBar.Title>2025 김동률 콘서트 '산책'</BaseAppBar.Title>
            <button>
              <IcSearch height={28} width={28} />
            </button>
          </BaseAppBar>
        </ActivityLayout.Header>

        <ActivityLayout.Body>
          <ProductThumbnail />
          <ProductInfo />
          <Divider />
          <ProductDetailList />
        </ActivityLayout.Body>

        <ActivityLayout.Footer>
          <Button onClick={() => push('waitlist', {})}>예매하기</Button>
        </ActivityLayout.Footer>
      </ActivityLayout.ScrollArea>
    </ActivityLayout>
  );
};
