import Magnetic from "@/components/animations/Magnetic";
import ExternalLink from "@/components/ui/ExternalLink";
import { heroData } from "@/data/personal";
import { cn } from "@/lib/utils";

/** The brand-coloured, magnetic "start a conversation" link. */
export default function CtaLink({ children, className, strength, innerStrength }) {
  return (
    <Magnetic strength={strength} innerStrength={innerStrength}>
      <ExternalLink
        href={heroData.cta.url}
        className={cn("rounded-full bg-brand font-semibold text-brand-ink", className)}
      >
        {children}
      </ExternalLink>
    </Magnetic>
  );
}
