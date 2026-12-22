import { Activity, Cloud, Code2, Container, Layers, Terminal, Workflow } from "lucide-react";

const map = { cloud: Cloud, workflow: Workflow, container: Container, layers: Layers, activity: Activity, terminal: Terminal, code: Code2 };
export type IconName = keyof typeof map;

export default function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const C = map[name];
  return <C size={size} aria-hidden="true" />;
}
