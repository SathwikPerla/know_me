import { FaGithub, FaLinkedin, FaXTwitter, FaInstagram } from 'react-icons/fa6';
import { Mail, FileText } from 'lucide-react';
import type { IconComponent } from '@/components/ui/minimalist-hero';
import type { SocialKind } from '@/content/types';

// Brand icons come from react-icons (lucide is removing brand logos); generic ones from lucide.
export const socialIcons: Record<SocialKind, IconComponent> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  instagram: FaInstagram,
  email: Mail,
  resume: FileText,
};
