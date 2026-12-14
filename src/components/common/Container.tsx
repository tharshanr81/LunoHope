type ContainerProps = {
  children: React.ReactNode;
};

export default function Container({
  children,
}: ContainerProps) {
  return (
    
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}