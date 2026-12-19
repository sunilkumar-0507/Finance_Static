import Image from "next/image";
import Link from "next/link";
import mark from "../../public/images/asr-finance-mark.jpg";

/**
 * The supplied ASR Finance mark, unaltered, with the company name set in type.
 * The mark's JPEG has a white ground, so it is always placed on white.
 * `className` controls the rendered size of the mark (width; height follows).
 */
export function Logo({
  className = "w-[52px] lg:w-[64px]",
  showName = true,
  priority = false,
  nameClassName = "text-[1.3rem] lg:text-[1.5rem]",
}: {
  className?: string;
  showName?: boolean;
  priority?: boolean;
  nameClassName?: string;
}) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 lg:gap-3.5" aria-label="ASR Finance – home">
      <Image
        src={mark}
        alt="ASR Finance logo"
        width={128}
        height={Math.round((128 * mark.height) / mark.width)}
        priority={priority}
        className={`h-auto transition-transform duration-500 ease-out group-hover:scale-[1.04] ${className}`}
      />
      {showName && (
        <span className={`font-display font-bold leading-none tracking-[-0.01em] text-ink ${nameClassName}`}>
          ASR <span className="text-violet-600">Finance</span>
        </span>
      )}
    </Link>
  );
}
