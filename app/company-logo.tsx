import Image from "next/image";

/** Display the mark from the supplied lockup without modifying the artwork. */
export default function CompanyLogo({ priority = false, large = false }: { priority?: boolean; large?: boolean }) {
  return (
    <span className={`block shrink-0 overflow-hidden bg-white mix-blend-multiply ${large ? "h-14 w-14 sm:h-16 sm:w-16" : "h-12 w-12"}`} aria-hidden="true">
      <Image
        src="/images/brand/active-orbit-original.png"
        alt=""
        width={2975}
        height={802}
        sizes={large ? "240px" : "180px"}
        preload={priority}
        className="h-full w-auto max-w-none"
      />
    </span>
  );
}
