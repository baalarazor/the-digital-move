import Image from "next/image";
import Link from "next/link";

export function BrandLogo({ size = 64 }: { size?: number }) {
  return (
    <Link href="/" aria-label="The Digital Move home" className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
      <Image src="/the-digital-move-logo.jpeg" alt="The Digital Move" width={size} height={size} priority className="rounded-lg" />
    </Link>
  );
}
