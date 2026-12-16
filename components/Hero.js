import Photo from "./Photo";

// Several hero shapes so neighbouring pages do not look the same.
export default function Hero({ variant, photo, photo2, alt, title, text, children }) {
  const copy = (light = false) => (
    <div>
      <h1 className="rise max-w-2xl text-4xl font-bold leading-[1.05] md:text-6xl">{title}</h1>
      <p className={`rise mt-5 max-w-md ${light ? "text-cream/85" : "text-mute"}`} style={{ animationDelay: ".12s" }}>{text}</p>
      {children && <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".24s" }}>{children}</div>}
    </div>
  );
  const pic = (props) => <Photo src={photo} alt={alt} priority {...props} />;
  const two = "wrap grid items-center gap-12 py-16 md:grid-cols-2 md:py-24";

  if (variant === "full" || variant === "center") return (
    <section className="relative grid min-h-[34rem] overflow-hidden text-cream">
      {pic({ className: "!absolute inset-0", img: "kenburns", sizes: "100vw" })}
      <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/60 to-plum/30" />
      <div className={`wrap relative flex pb-14 pt-24 ${variant === "center" ? "flex-col items-center justify-center text-center [&_p]:mx-auto [&_div]:justify-center" : "items-end"}`}>{copy(true)}</div>
    </section>
  );
  if (variant === "diagonal") return (
    <section className="relative overflow-hidden border-b border-sand md:min-h-[32rem]">
      <div className="wipe-x h-72 md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[55%]">{pic({ className: "size-full md:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]", img: "kenburns" })}</div>
      <div className="wrap relative flex py-14 md:min-h-[32rem] md:items-center"><div className="md:max-w-[42%]">{copy()}</div></div>
    </section>
  );
  if (variant === "polaroid") return (
    <section className={two}>
      {copy()}
      <div className="relative mx-auto h-96 w-full max-w-md">
        <div className="rise absolute left-0 top-0 w-3/4"><div className="-rotate-6 bg-ivory p-3 pb-12 shadow-xl transition duration-500 hover:rotate-0">{pic({ className: "h-64" })}</div></div>
        <div className="rise absolute bottom-0 right-0 w-2/3" style={{ animationDelay: ".3s" }}><div className="float"><div className="rotate-6 bg-ivory p-3 pb-10 shadow-xl"><Photo src={photo2} alt="" className="h-48" /></div></div></div>
      </div>
    </section>
  );
  if (variant === "porthole") return (
    <section className={two}>
      {copy()}
      <div className="relative mx-auto aspect-square w-full max-w-md">
        <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0" aria-hidden="true">
          <path id="ring" d="M100 10a90 90 0 110 180a90 90 0 110-180" fill="none" />
          <text fontSize="10.5" fill="#9c4f47" className="font-display"><textPath href="#ring" textLength="560">Precision across borders ✦ Precision across borders ✦ Precision across borders ✦</textPath></text>
        </svg>
        {pic({ className: "!absolute inset-[13%] rounded-full", img: "kenburns" })}
      </div>
    </section>
  );
  if (variant === "slats") return (
    <section className="wrap pt-16">
      <div className="pb-10">{copy()}</div>
      <div className="grid h-80 grid-cols-5 gap-2 md:h-[26rem]" role="img" aria-label={alt}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="overflow-hidden rounded-t-full">
            <div className="slat relative h-full overflow-hidden" style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="absolute inset-y-0" style={{ width: "calc(500% + 2rem)", left: `calc(${-i} * (100% + .5rem))` }}>{pic({ alt: "", className: "size-full", sizes: "100vw" })}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
  if (variant === "duo") return (
    <section className={two}>
      {copy()}
      <div className="grid grid-cols-2 items-end gap-4">
        <div className="rise">{pic({ className: "arch h-96", img: "kenburns", sizes: "25vw" })}</div>
        <div className="rise" style={{ animationDelay: ".25s" }}><Photo src={photo2} alt="" className="arch h-72" sizes="25vw" /></div>
      </div>
    </section>
  );
  if (variant === "band") return (
    <section className="pt-16 text-center [&_h1]:mx-auto [&_p]:mx-auto">
      <div className="wrap">{copy()}</div>
      <div className="wipe-x mx-3 mt-12">{pic({ className: "h-72 rounded-[2.5rem] md:h-[24rem]", img: "par", sizes: "100vw" })}</div>
    </section>
  );
  if (variant === "frame") return (
    <section className={two}>
      <div className="rise relative order-last md:order-first">
        <div aria-hidden="true" className="absolute inset-0 -translate-x-4 translate-y-4 rounded-3xl border-2 border-rose" />
        {pic({ className: "h-96 rounded-3xl", img: "kenburns" })}
      </div>
      {copy()}
    </section>
  );
  return (
    <section className={two}>
      {copy()}
      <div className="rise mx-auto w-full max-w-sm rounded-t-full border border-oak/60 p-3">{pic({ className: "arch h-[28rem]", img: "kenburns" })}</div>
    </section>
  );
}
