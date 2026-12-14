type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        bg-white
        rounded-2xl
        shadow-sm
        hover:shadow-lg
        transition duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
}
