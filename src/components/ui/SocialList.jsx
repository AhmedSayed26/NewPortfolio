import { ArrowUpRight } from "lucide-react";
import RollText from "@/components/animations/RollText";
import ExternalLink from "@/components/ui/ExternalLink";
import { SocialLinks } from "@/data/socialLinks";
import { cn } from "@/lib/utils";

export default function SocialList({ className, linkClassName, iconSize = 14 }) {
  return (
    <ul className={cn("flex flex-col gap-1.5", className)}>
      {SocialLinks.map((social) => (
        <li key={social.name}>
          <ExternalLink
            href={social.url}
            className={cn("inline-flex items-center gap-2 font-medium", linkClassName)}
          >
            <RollText hoverClassName="accent-word">{social.name}</RollText>
            <ArrowUpRight size={iconSize} aria-hidden="true" className="text-muted-foreground" />
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
