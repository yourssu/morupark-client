export const Button = ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      className="bg-bluePrimary w-full cursor-pointer rounded-[10px] px-2.5 py-3 font-bold text-white"
      {...props}
    >
      {children}
    </button>
  );
};
