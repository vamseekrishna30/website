import Image from 'next/image'

type PhotoBackdropProps = {
  src: string
  position?: string
}

export function PhotoBackdrop({ src, position = 'center' }: PhotoBackdropProps) {
  return (
    <div className="absolute inset-0 -z-10" aria-hidden>
      <Image src={src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 bg-foreground/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/50 via-transparent to-foreground/60" />
    </div>
  )
}
