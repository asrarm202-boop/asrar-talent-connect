import { FaInstagram, FaLinkedinIn, FaSnapchat } from "react-icons/fa6";
import { socialLinks } from "@/content/site";
import { cn } from "@/lib/utils";

const icons = { linkedin: FaLinkedinIn, instagram: FaInstagram, snapchat: FaSnapchat };

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {socialLinks.map((s) => {
        const Icon = icons[s.icon];
        return (
          <li key={s.href}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:text-primary"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
