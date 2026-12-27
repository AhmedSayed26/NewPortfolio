import RollText from "@/components/animations/RollText";
import { menuItems } from "@/data/navigation";
import { pad } from "@/lib/format";

/** The big section links. onNavigate(event, link) runs on click. */
export default function MenuLinks({ onNavigate }) {
  return (
    <nav aria-label="Sections">
      <ul className="flex flex-col">
        {menuItems.map((item, i) => (
          <li key={item.id} className="overflow-clip border-b border-line first:border-t">
            <a
              data-menu-item
              href={item.link}
              aria-label={item.ariaLabel}
              onClick={(e) => onNavigate(e, item.link)}
              className="group flex items-baseline gap-4 py-2 sm:gap-8"
            >
              <span className="section-label w-8 shrink-0 tabular-nums">({pad(i + 1)})</span>
              <RollText
                className="text-[clamp(2.5rem,8vw,7rem)] font-black uppercase leading-[0.95] tracking-tight [font-stretch:80%]"
                hoverClassName="accent-word normal-case"
              >
                {item.label}
              </RollText>
              {item.badge && <span className="section-label hidden sm:inline">{item.badge}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
