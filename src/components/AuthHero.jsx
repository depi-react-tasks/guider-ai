// Left-hand visual panel on the login, sign-up and password-recovery screens,
// from the Stitch auth screens: navy panel, photo at 40% opacity, the
// intended-destination badge, the headline, and the callout card at the foot.
export default function AuthHero({ badge, title, subtitle, image = 'img/hero-nile-v2.jpg', note }) {
  const callout = note || {
    title: 'Seamless Redirect',
    text: 'After signing in, we’ll take you straight back to where you left off — whether you were saving a destination, booking a guide, or planning with AI.',
  }

  return (
    <section className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-deep p-6 text-white lg:col-span-6 lg:min-h-screen lg:p-10">
      <img src={image} alt="Felucca sailboats on the Nile at golden hour" className="absolute inset-0 h-full w-full object-cover opacity-40" />

      <div className="relative z-10 flex max-w-md flex-col gap-4 pt-2 lg:pt-4">
        {badge && (
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-primary">
            <span className="msym text-[18px] text-teal">lock_open</span>
            <span>{badge}</span>
          </span>
        )}
        <h1 className="font-headline text-3xl font-bold leading-tight lg:text-[48px] lg:leading-[56px] lg:tracking-[-0.75px]">
          {title}
        </h1>
        {subtitle && <p className="text-sm leading-6 text-white lg:text-base">{subtitle}</p>}
      </div>

      <div className="relative z-10 mt-6 hidden max-w-md flex-col gap-2 rounded-2xl border border-white/20 bg-primary/90 p-6 lg:flex">
        <span className="flex items-center gap-2">
          <span className="msym msym-fill text-[18px] text-gold">{callout.points ? 'lock_open' : 'verified'}</span>
          <span className="text-xs font-semibold text-white">{callout.title}</span>
        </span>
        {callout.text && <p className="text-xs leading-5 text-white">{callout.text}</p>}
        {callout.points && (
          <ul className="mt-1 flex flex-col gap-1.5">
            {callout.points.map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs leading-5 text-white">
                <span className="msym msym-fill text-[16px] text-gold">check_circle</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
