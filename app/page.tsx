import Image from "next/image";

export default function Home() {
  return (
    <Image
      src="/next.svg"
      alt="Next.js logo"
      width={100}
      height={20}
      // Rarely fails with `priority`, if ever
      // priority
    />
  );
  // return "string";
  // return null;
}
