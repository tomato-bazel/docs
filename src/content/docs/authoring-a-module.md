---
title: Authoring a module
description: Publish a versioned module to the registry with the rels tool.
editPath: authoring-a-module.md
---

Modules are published to the registry with the `rels` tool (in [`tomato-bazel/bazel-registry`](https://github.com/tomato-bazel/bazel-registry)), which cuts a version from a GitHub tag.

## Cut a release

1. Tag the module repo at the release commit. The tag is `v<version>`, matching the `version` in its `MODULE.bazel`:

   ```bash
   git tag v0.1.0 && git push origin v0.1.0
   ```

   The repo (and thus the tag tarball) must be **public**, because CI fetches a module's source without credentials.

2. From a `bazel-registry` checkout, cut the version. `rels` fetches the tag tarball, computes the integrity hash, writes `modules/<name>/<version>/{source.json, MODULE.bazel}` and updates `metadata.json`:

   ```bash
   bazel run //tools/rels:rels -- release \
     --repo tomato-bazel/<repo> --version 0.1.0 --name <module_name>
   ```

3. Open a pull request. The [gates](/concepts/gating/) run on it, and it can merge only if it adds no finding. `registry.tbzl.dev` serves the new version within about a minute of the merge, and it appears in the [Modules reference](/reference/modules/) on the next docs build.

## Conventions

- Module `name` is the bzlmod module name (snake_case), which may differ from the repo basename. Pass `--name` when it does.
- `rels audit` flags drift between tags and the registry, a missing CI setup or CHANGELOG, and drift in dependency pins.
