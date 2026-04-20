import Link from "next/link";

const items = [
  { href: "/", label: "Dashboard" },
  { href: "/learn", label: "Learn" },
  { href: "/sim", label: "Simulator" },
  { href: "/compliance", label: "Compliance" },
  { href: "/workspace", label: "Workspace" },
];

export function Nav() {
  return (
    <nav className="bg-gray-900 border-b border-gray-800 text-white py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold flex items-center gap-2 hover:opacity-80 transition">
          <span className="text-agent-navy">Agent</span>
          <span className="text-agent-orange">OS</span>
        </Link>
        <div className="flex gap-8">
          {items.slice(1).map((i) => (
            <Link key={i.href} href={i.href} className="text-gray-300 hover:text-agent-cyan transition font-medium">
              {i.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
