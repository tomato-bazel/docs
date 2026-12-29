---
title: Using the registry
description: Add registry.tbzl.dev to your .bazelrc and depend on a module.
editPath: using-the-registry.md
---

Point Bazel at the tomato-bazel registry and depend on any published module. Every version is immutable, and Bazel checks its integrity hash.

## Add the registry

Add it to your `.bazelrc`, ahead of the BCR:

```bash
common --registry=https://registry.tbzl.dev/
common --registry=https://bcr.bazel.build/
```

Bazel consults registries left-to-right, so a module present in both resolves from `registry.tbzl.dev` first, falling back to the BCR.

## Depend on a module

In `MODULE.bazel`:

```python
bazel_dep(name = "rules_tomato", version = "0.1.2")
```

A pin resolves to `registry.tbzl.dev/modules/<name>/<version>/`, which holds `MODULE.bazel` and `source.json` and never changes. The CDN caches those files for a long time. The index, `metadata.json`, has a short TTL, so a new version is visible within about a minute.

## What's published

The [Modules reference](/reference/modules/) lists every module and its versions. Sources live in the public [`tomato-bazel/bazel-registry`](https://github.com/tomato-bazel/bazel-registry) repo.
