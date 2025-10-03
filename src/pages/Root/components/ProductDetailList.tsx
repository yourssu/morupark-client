import { IcArrowsChevronRight } from '@/components/Icons/IcArrowsChevronRight';

export const ProductDetailList = () => {
  return (
    <div className="flex w-full flex-col gap-2 px-3.5 py-4.5">
      {content.map((item) => (
        <div className="flex items-center text-[13px] font-medium" key={item.category}>
          <div className="text-neutralSubtle mr-4.5">{item.category}</div>
          <div>{item.description}</div>
          {item.url && (
            <a className="ml-1.5" href={item.url} rel="noopener noreferrer" target="_blank">
              <IcArrowsChevronRight height={13} width={13} />
            </a>
          )}
        </div>
      ))}
    </div>
  );
};

const content = [
  { category: '장소', description: '올림픽공원 KSPO DOME', url: 'https://www.naver.com' },
  { category: '기간', description: '2025.11.08 ~ 2025.11.16' },
];
