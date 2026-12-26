import { Zap, Wrench, Hammer, Sparkles, PaintRoller, Cpu } from 'lucide-react'
const icons = { Zap, Wrench, Hammer, Sparkles, PaintRoller, Cpu }
export default function CategoryIcon({ name, className }) {
  const Icon = icons[name] || Wrench
  return <Icon className={className} aria-hidden="true" />
}
