import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon, XIcon } from '@/components/ui/BrandIcons';

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: XIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  whatsapp: WhatsAppIcon,
} as const;

export function SocialIcon({ name, size = 18 }: { name: keyof typeof iconMap; size?: number }) {
  const Icon = iconMap[name] ?? GithubIcon;
  return <Icon size={size} />;
}
