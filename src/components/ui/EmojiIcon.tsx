import Image from 'next/image';

interface EmojiIconProps {
  emoji: string;
  className?: string;
}

// The potato emoji is replaced by the brand mascot image; every other emoji renders as text.
export default function EmojiIcon({ emoji, className = '' }: EmojiIconProps) {
  if (emoji === '🥔') {
    return (
      <Image
        src="/images/optimized/hana-na.webp"
        alt=""
        aria-hidden="true"
        width={6296}
        height={3775}
        sizes="160px"
        className={`inline-block align-[-0.15em] object-contain ${className}`}
      />
    );
  }

  return <>{emoji}</>;
}
