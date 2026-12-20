# workbench migration

## What was copied

The snapshot contains 38 project files before this guide including `.github/`, `content/`, `lib/`, `public/`, `scripts/`, `src/`, `test/`. The source revision was `f4d948e5aac6`. Selected local edits are included. The source checkout was retained. Nested repositories have their own guides.

## How it was copied

A filtered file snapshot was packaged in a tar archive for removable storage and transferred over SSH to an isolated Linux x86-64 directory. SHA-256 checks cover the extracted files. The transfer excludes Git internals, installed dependencies, virtual environments, local credentials, caches and build products. Preserve the relative paths and executable bits when extracting.

## Restore on Linux

1. Use Node.js >=22.23.4 and run `npm ci`. Check with `npm run test`.
2. Populate a private .env from .env.example with development values. Keep it out of Git.
