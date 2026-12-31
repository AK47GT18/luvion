import Image from "next/image";

interface KabazaStepIllustrationProps {
  step: string;
  className?: string;
}

const STEP_IMAGES: Record<string, { src: string; alt: string }> = {
  "01": {
    src: "/images/kabaza-step-01.jpg",
    alt: "Buyer standing beside a Luvion electric motorcycle holding a helmet",
  },
  "02": {
    src: "/images/kabaza-step-02.jpg",
    alt: "Owner and Luvion representative signing the Kabaza management agreement",
  },
  "03": {
    src: "/images/kabaza-step-03.jpg",
    alt: "Luvion coordinator handing a helmet and key to an assigned Kabaza rider",
  },
  "04": {
    src: "/images/kabaza-step-04.jpg",
    alt: "Assigned rider riding a Luvion electric motorcycle in Lilongwe",
  },
  "05": {
    src: "/images/kabaza-step-05.jpg",
    alt: "Bike owner checking agreed monthly returns payout on a smartphone",
  },
};

export function KabazaStepIllustration({
  step,
  className = "aspect-[4/3] w-full",
}: KabazaStepIllustrationProps) {
  const item = STEP_IMAGES[step] ?? STEP_IMAGES["01"];

  return (
    <div className={`relative overflow-hidden bg-transparent ${className}`}>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 100vw, 280px"
        className="object-contain mix-blend-multiply"
      />
    </div>
  );
}
