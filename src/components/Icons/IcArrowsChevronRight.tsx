import type { BaseIconProps } from '@/components/Icons/type';

export const IcArrowsChevronRight = ({ width = 16, height = 16, ...props }: BaseIconProps) => {
  return (
    <svg
      fill="none"
      height={height}
      viewBox="0 0 12 13"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M4.00016 10.8749C4.09969 10.8754 4.19522 10.8357 4.26516 10.7649L8.26516 6.76492C8.41139 6.61852 8.41139 6.38133 8.26516 6.23492L4.26516 2.23492C4.1174 2.09724 3.88715 2.10131 3.74435 2.24411C3.60154 2.38692 3.59748 2.61717 3.73516 2.76492L7.47016 6.49992L3.73516 10.2349C3.58893 10.3813 3.58893 10.6185 3.73516 10.7649C3.8051 10.8357 3.90063 10.8754 4.00016 10.8749Z"
        fill="#7D7D7D"
      />
    </svg>
  );
};
