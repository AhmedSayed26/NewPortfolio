import { ArrowUpRight } from "lucide-react";
import RollText from "@/components/animations/RollText";
import Clock from "@/components/ui/Clock";
import CtaLink from "@/components/ui/CtaLink";
import SocialList from "@/components/ui/SocialList";
import { heroData } from "@/data/personal";

export default function MenuAside() {
  return (
    <div className="flex flex-col gap-8 md:min-w-56 md:pb-2">
      <div data-menu-meta>
        <p className="section-label mb-3">Socials</p>
        <SocialList linkClassName="text-lg" iconSize={16} />
      </div>

      <div data-menu-meta>
        <p className="section-label mb-3">Local time</p>
        <p className="text-lg font-medium tabular-nums">
          {heroData.location} — <Clock timeZone={heroData.timeZone} />
        </p>
      </div>

      <div data-menu-meta>
        <CtaLink className="inline-flex items-center gap-2 px-6 py-3">
          <RollText>{heroData.cta.label}</RollText>
          <ArrowUpRight size={18} aria-hidden="true" />
        </CtaLink>
      </div>
    </div>
  );
}
