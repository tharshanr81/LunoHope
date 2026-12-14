type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {

  const baseStyles =
    "px-6 py-3 rounded-2xl font-semibold transition duration-300";

  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white shadow-lg",

    secondary:
      "bg-white hover:bg-gray-100 text-[#0F172A]",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}