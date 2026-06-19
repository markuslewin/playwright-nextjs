# Playwright + Next.js

```sh
npx playwright test # works!
npx playwright test --ui # doesn't work
```

Tests connecting to Next.js's dev server sometimes fail with:

```txt
Error: apiRequestContext._wrapApiCall: file data stream has unexpected number of bytes
Error: End of central directory record signature not found. Either not a zip file, or file is truncated.
```
