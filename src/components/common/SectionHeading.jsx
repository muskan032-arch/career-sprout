function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {

  const alignment = {
    center: "text-center mx-auto",
    left: "text-left",
  };

  return (
    <div className={`max-w-3xl ${alignment[align]}`}>

      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-600">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-slate-900">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base md:text-lg leading-8 text-slate-600">
          {description}
        </p>
      )}

    </div>
  );
}

export default SectionHeading;