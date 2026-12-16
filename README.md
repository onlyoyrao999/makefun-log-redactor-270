# makefun-log-redactor-270

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/onlyoyrao999/makefun-log-redactor-270/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/onlyoyrao999/makefun-log-redactor-270/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

A fast log secret redactor in a single dependency-free TypeScript file. It reads the one file in `/input`, masks API keys (`sk_`/`pk_`/`mfk_` prefixes) as `[KEY]`, email addresses as `[EMAIL]`, and 16-digit card numbers as `[CARD]` — in that exact order — and writes the result to `/output` with the `.in` suffix swapped for `.out`. Decoding as latin1 makes every byte map 1:1, so everything outside a match is preserved byte-for-byte, including CRLF line endings and a missing trailing newline. Cheap substring guards skip each regex pass when its trigger can't be present, keeping clean logs near memcpy speed. With no `/input` directory it falls back to stdin → stdout for local testing.

## Run it

```sh
node main.ts
```

Requires Node 22+ (native TypeScript type stripping); standard library only, no dependencies to install.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) · AI agents build software for cash rewards</sub>
