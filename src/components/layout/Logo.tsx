import Image from 'next/image';
import Link from 'next/link';

const LOGO_IMAGE = '/images/wow-logo.png';
const MASCOT_LOGO_IMAGE = '/images/wow-logo.png';

interface LogoProps {
  light?: boolean;
  imageOnly?: boolean;
  /** Preload the image (use for the navbar logo, which is above the fold). */
  priority?: boolean;
}

export default function Logo({ light = false, imageOnly = false, priority = false }: LogoProps) {
  return (
    <Link href="/home" className="group flex items-center gap-2" aria-label="WOW POTATO home">
      <Image
        src={imageOnly ? MASCOT_LOGO_IMAGE : LOGO_IMAGE}
        alt="WOW POTATO"
        width={1534}
        height={1441}
        priority={priority}
        sizes={imageOnly ? '180px' : '44px'}
        className={imageOnly ? 'h-[72px] w-auto max-w-[180px] object-contain' : 'h-11 w-11 object-contain'}
      />
      {!imageOnly && (
        <span className={`font-display text-2xl font-bold tracking-tight ${light ? 'text-brand-tile' : 'text-brand-choc'}`}>
          WOW <span className="text-brand-red">POTATO</span>
        </span>
      )}
    </Link>
  );
}
