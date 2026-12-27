import { ArrowUpRight } from "lucide-react";
import RollText from "@/components/animations/RollText";
import Clock from "@/components/ui/Clock";
import CtaLink from "@/components/ui/CtaLink";
import ScrollTo from "@/components/ui/ScrollTo";
import SocialList from "@/components/ui/SocialList";
import { menuItems } from "@/data/navigation";
import { heroData } from "@/data/personal";

const sections = menuItems.filter((item) => item.id !== "contact");

export default function FooterColumns() {
  return (
    <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div data-footer-item>
        <CtaLink
          strength={0.25}
          className="group inline-flex items-center gap-4 py-3 pl-7 pr-3 text-lg sm:text-xl"
        >
          <RollText>Start a project</RollText>
          <span className="grid size-11 place-items-center rounded-full bg-brand-ink text-brand transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={20} aria-hidden="true" />
          </span>
        </CtaLink>
      </div>

      <div data-footer-item>
        <p className="section-label mb-3">Socials</p>
        <SocialList />
      </div>

      <div data-footer-item className="hidden md:block">
        <p className="section-label mb-3">Menu</p>
        <ul className="flex flex-col gap-1.5">
          {sections.map((item) => (
            <li key={item.id}>
              <ScrollTo to={item.link} className="font-medium">
                <RollText hoverClassName="accent-word">{item.label}</RollText>
              </ScrollTo>
            </li>
          ))}
        </ul>
      </div>

      <div data-footer-item>
        <p className="section-label mb-3">Local time</p>
        <p className="font-medium tabular-nums">
          {heroData.location}
          <br />
          <Clock timeZone={heroData.timeZone} />
        </p>
      </div>
    </div>
  );
}
