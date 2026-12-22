# Test context `expect.element` in Vitest browser mode

```sh
pnpm install
pnpm exec playwright install chromium
pnpm test
```

- `module-level expect.element works`: passes.
- `test context expect.element fails`: `TypeError: expect.element is not a function`.

The `repro` workflow runs the same commands on each push.
