import {
  Code2,
  Database,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Twitter,
  Youtube,
} from 'lucide-react';
import type { SocialPlatform } from '../../types/portfolio';

interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
}

export function SocialIcon({
  platform,
  className = 'h-4 w-4',
}: SocialIconProps) {
  switch (platform) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'twitter':
      return <Twitter className={className} aria-hidden="true" />;
    case 'website':
      return <Globe className={className} aria-hidden="true" />;
    case 'leetcode':
      return <Code2 className={className} aria-hidden="true" />;
    case 'kaggle':
      return <Database className={className} aria-hidden="true" />;
    case 'youtube':
      return <Youtube className={className} aria-hidden="true" />;
    default:
      return <ExternalLink className={className} aria-hidden="true" />;
  }
}
