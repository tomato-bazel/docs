---
title: Overview
description: tomato-bazel is a Bazel module registry that checks every version, and a set of rules_* that turn written instructions for agents into build steps.
editPath: overview.md
---

**tomato-bazel** is a [Bazel](https://bazel.build) module registry and a set of reusable `rules_*` for a hermetic workflow on bzlmod. It is built on one idea:

> **Every skill wants to be a rule.** A skill is knowledge you hope gets followed. A rule is knowledge the build enforces.

[Skills and rules](/concepts/skills-and-rules/) explains the idea, and [the thesis](https://tbzl.dev/thesis) on tbzl.dev makes the argument for it. The rest of this page points Bazel at the registry.

## What's here

- **`registry.tbzl.dev`** is a [bzlmod registry](https://bazel.build/external/registry) serving the tomato-bazel modules (`rules_*`, brand tooling, and more), fronted by a CDN over the public [`tomato-bazel/bazel-registry`](https://github.com/tomato-bazel/bazel-registry).
- **`static.tbzl.dev`** serves the brand assets (marks, icons).
- **`docs.tbzl.dev`** is this site.

## Point Bazel at the registry

Add the registry to your `.bazelrc`, ahead of the BCR:

```bash
common --registry=https://registry.tbzl.dev/
common --registry=https://bcr.bazel.build/
```

Then depend on any module in your `MODULE.bazel`:

```python
bazel_dep(name = "rules_lean", version = "0.7.5")
```

See [Using the registry](/using-the-registry/) for the details, or browse every published module in the [Modules reference](/reference/modules/).

## How versions are checked

Every version in the registry is checked against invariants derived from its own
module graph. The gates look for a published module that carries a `*_override`, one
that registers a toolchain onto its consumers, and a third-party dependency that the
registry resolves at more than one version, among others.

- [Gating](/concepts/gating/) explains how a check works, and why one version per
  dependency matters more since Bazel made `compatibility_level` a no-op.
- [Registry conformance](/conformance/) shows what the checks find today, per gate
  and per module.

## More to read

- [Blast radius](/concepts/blast-radius/): how the targets a change can affect are
  computed from the graph.
- [Evidence labels](/concepts/evidence/): what proved, tested, assumed and direction
  mean in these docs.
- [Architecture](/architecture/overview/): the components behind the three products
  (Roma, Crova, test selection, the tbzl CLI), and the state of each.
