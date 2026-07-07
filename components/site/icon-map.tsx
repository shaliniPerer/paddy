import {
  Bird,
  Camera,
  CloudRain,
  Droplets,
  Flower2,
  Handshake,
  HeartPulse,
  Leaf,
  LucideIcon,
  Map,
  Recycle,
  Shield,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sunrise,
  Trees,
  Waves
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Bird,
  Camera,
  CloudRain,
  Droplets,
  Flower2,
  Handshake,
  HeartPulse,
  Leaf,
  Map,
  Recycle,
  Shield,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sunrise,
  Trees,
  Waves
};

export function IconByName({
  name,
  className
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Leaf;
  return <Icon aria-hidden="true" className={className} />;
}
