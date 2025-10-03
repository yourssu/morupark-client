import type { BaseIconProps } from '@/components/Icons/type';

export const IcArrowsChevronLeft = ({ width = 16, height = 16, ...props }: BaseIconProps) => {
  return (
    <svg
      fill="none"
      height={height}
      viewBox="0 0 28 28"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M18.6665 24.2083C18.4343 24.2094 18.2114 24.1169 18.0482 23.9517L8.71488 14.6183C8.37369 14.2767 8.37369 13.7233 8.71488 13.3817L18.0482 4.04832C18.393 3.72707 18.9302 3.73654 19.2634 4.06976C19.5967 4.40297 19.6061 4.94022 19.2849 5.28498L10.5699 14L19.2849 22.715C19.6261 23.0566 19.6261 23.61 19.2849 23.9517C19.1217 24.1169 18.8988 24.2094 18.6665 24.2083Z"
        fill="currentColor"
      />
    </svg>
  );
};
