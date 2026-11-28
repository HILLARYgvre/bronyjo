# Security Specification & TDD Scenarios (`menu_items`)

## 1. Data Invariants
1. Public visitors can read the non-PII `menu_items` catalog so shoppers can view prices, descriptions, and whether an item is in stock (`inStock`).
2. Only a signed-in Google account with `email_verified == true` and email `cyhguin@gmail.com` (`isAdmin()`) may create, update, or delete any document in `/menu_items/{itemId}`.
3. Every `MenuItem` write must satisfy `isValidMenuItem(incoming())` (strict required/allowed keys, bounded string lengths, positive integer/number price, bounded tags array `<= 5`, `imageUrl` restricted to `https://` or compressed `webp`/`jpeg`/`png` data URIs `<= 200000` chars, `updatedBy == request.auth.uid`, and `updatedAt == request.time`).
4. `id` and `createdAt` are immutable after document creation (`incoming().id == existing().id` and `incoming().createdAt == existing().createdAt`).
5. All other Firestore paths are denied by the top-level default-deny catch-all rule.

## 2. Adversarial "Dirty Dozen" Payloads
1. Unauthenticated `create` on `/menu_items/new-cake` -> `PERMISSION_DENIED`.
2. Signed-in non-admin Gmail (`other@gmail.com`, verified) `update` on `/menu_items/classic-brownies` toggling `inStock: false` -> `PERMISSION_DENIED`.
3. Spoofed admin email (`cyhguin@gmail.com` with `email_verified: false`) `update` -> `PERMISSION_DENIED`.
4. Admin `create` with a ghost/shadow field `{ ..., isFeaturedSecret: true }` -> `PERMISSION_DENIED` (`hasOnly` check).
5. Admin `create` with invalid document ID (`../bad` or > 64 chars) -> `PERMISSION_DENIED` (`isValidId` check).
6. Admin `create` with negative or zero price (`price: -1000`) -> `PERMISSION_DENIED`.
7. Admin `create` with oversized description (> 600 chars) -> `PERMISSION_DENIED`.
8. Admin `create` with unbounded tags array (> 5 items) or non-string first element -> `PERMISSION_DENIED`.
9. Admin `update` attempting to mutate immutable `createdAt` or `id` -> `PERMISSION_DENIED`.
10. Admin `update` attempting to forge `updatedAt` with a client timestamp instead of `request.time` -> `PERMISSION_DENIED`.
11. Admin `create` setting `updatedBy` to another UID instead of `request.auth.uid` -> `PERMISSION_DENIED`.
12. Any read or write on an unlisted path such as `/admin_secrets/config` or `/users/uid` -> `PERMISSION_DENIED`.
