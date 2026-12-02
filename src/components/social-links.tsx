import { siteConfig } from "@/lib/site-config";
import { Icon } from "./icon";

export function SocialLinks() {
  return <nav className="footer-social-links" aria-label="Social media">
    {siteConfig.socialLinks.map(social => <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.name} (opens in a new tab)`}>
      <Icon name={social.icon} /><span>{social.name}</span>
    </a>)}
  </nav>;
}
