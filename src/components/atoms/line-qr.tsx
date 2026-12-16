import Image from "next/image";

export function LineQr({ size, alt }: { size: string; alt: string }) {
  return <Image src="/images/line-qr.png" alt={alt} width={540} height={540} className={`${size} object-contain`} />;
}
