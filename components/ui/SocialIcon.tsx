import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import type { SocialKey } from "@/lib/constants";

const MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  instagram: FaInstagram,
  facebook: FaFacebookF,
} as const;

export function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  const Icon = MAP[name];
  return <Icon aria-hidden className={className} />;
}
