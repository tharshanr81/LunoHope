type SectionTitleProps = {
  title: string;
  subtitle?: string;
  center?: boolean;
};

export default function SectionTitle({
  title,
  subtitle,
  center = false,
}: SectionTitleProps) {
  return (
    <div className={center ? "text-center" : ""}>

      <h2 className="text-lg md:text-xl pb-2 font-bold text-[#0F172A]">
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-gray-500 text-lg leading-8 ${center
              ? "max-w-2xl mx-auto text-center"
              : ""
            }`}
        >
          {subtitle}
        </p>
      )}

    </div>
  );
}