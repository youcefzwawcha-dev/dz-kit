# dz-kit

Small, dependency-free helpers for Algerian mobile numbers and dinar amounts.

```js
import { isMobile, toInternational, formatDZD, centimesToDinars } from "dz-kit";

isMobile("06 61 23 45 67");      // true
toInternational("0551234567");   // "+213551234567"
formatDZD(centimesToDinars(150000)); // 1500 dinars, formatted
```

The check covers number format only, not whether a line is active.

Run tests with `npm test`. Contributions are welcome.
