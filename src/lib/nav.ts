// The docs information architecture. Server-renders the sidebar and seeds the
// search fallback (when the Pagefind index isn't present, e.g. in `astro dev`).
export interface NavItem { title: string; href: string; badge?: string; snip?: string; }
export interface NavGroup { group: string; badge?: string; items: NavItem[]; }

export const NAV: NavGroup[] = [
  { group: "Get started", items: [
    { title: "Overview", href: "/", snip: "What tomato-bazel is and how the pieces fit." },
    { title: "Using the registry", href: "/using-the-registry/", snip: "Point Bazel at registry.tbzl.dev." },
    { title: "Authoring a module", href: "/authoring-a-module/", snip: "Publish a versioned module with rels." },
  ]},
  { group: "Concepts", items: [
    { title: "Skills and rules", href: "/concepts/skills-and-rules/", snip: "How prose is promoted to rules, gates and proofs." },
    { title: "Blast radius", href: "/concepts/blast-radius/", badge: "stable", snip: "rdeps — what a change can break." },
    { title: "Gating", href: "/concepts/gating/", snip: "Zero-row invariants proved from the module graph before a version is admitted." },
    { title: "Evidence labels", href: "/concepts/evidence/", snip: "Proved, tested, assumed, or direction — and what each does not establish." },
  ]},
  { group: "Architecture", items: [
    { title: "Overview", href: "/architecture/overview/", snip: "The components behind the three products, and the state of each." },
    { title: "Roma", href: "/architecture/roma/", badge: "preview", snip: "The Bazel-compatible engine in Rust; what its results establish." },
    { title: "Crova", href: "/architecture/crova/", badge: "preview", snip: "The content-addressed store behind the shared cache." },
    { title: "Test selection", href: "/architecture/test-selection/", badge: "preview", snip: "modgraph and tap: what a change reaches, and what the graph can't see." },
    { title: "tbzl CLI", href: "/architecture/tbzl/", badge: "preview", snip: "The command line, not yet public." },
    { title: "Truss", href: "/architecture/truss/", badge: "preview", snip: "One source depot. Parts run internally; not a product." },
  ]},
  { group: "Conformance", items: [
    { title: "Overview", href: "/conformance/", snip: "How the registry is doing against every invariant, right now." },
    { title: "Invariants", href: "/conformance/gates/", snip: "The gates: what each proves, and what it currently finds." },
    { title: "Third-party atoms", href: "/conformance/atoms/", snip: "The frontier — one live version per atom is the compatibility mechanism." },
  ]},
  { group: "Reference", items: [
    { title: "Modules", href: "/reference/modules/", snip: "Every module in the registry, generated." },
    { title: "Dependency graph", href: "/reference/graph/", snip: "The registry as a tomato vine — modules and their bazel_deps." },
  ]},
];

export function flatNav() {
  const out: {title:string;href:string;group:string;snip:string}[] = [];
  for (const g of NAV) for (const it of g.items)
    out.push({ title: it.title, href: it.href, group: g.group, snip: it.snip || "" });
  return out;
}
