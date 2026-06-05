# Lano — Project Plan (v1)

> **Tagline:** Every purchase, protected
> **Subtitle:** Scan receipts. Track warranties.
> **Stack:** React Native (Expo), TypeScript, SQLite, Cloud Vision API
> **Target:** Buildable solo in 6–8 weeks
> **Source of truth:** This file. Update it as decisions change.

---

## 1. Product Vision

Lano is a mobile-first receipt vault that turns paper receipts into structured, searchable data — and reminds users before warranties or return windows expire.

**Core insight:** People don't lose money because they don't have receipts. They lose money because receipts are unfindable when they need them most (warranty claim, return, dispute, taxes).

**v1 north star:** A user snaps a receipt in 5 seconds, the app extracts the key fields, and 11 months later notifies them 14 days before warranty expiry. That single loop is the entire product.

**What Lano is not (in v1):**
- Not an expense tracker
- Not a budgeting tool
- Not an accounting tool
- Not a multi-user team product
- Not a tax/BIR tool

If a feature doesn't reinforce *"never lose proof of a purchase"* or *"never miss a warranty deadline,"* it does not belong in v1.

---

## 2. MVP Scope

### In scope (must ship)

1. Capture receipt via camera or photo library upload
2. AI/OCR extraction: store name, date, total, currency, line items (when readable)
3. Review/edit screen so the user can correct anything wrong
4. Save receipt to local vault with original image
5. Add optional warranty period and/or return deadline
6. Local notifications: 14 days, 3 days, and 1 day before expiry
7. List/vault view: chronological, with thumbnail, store, total, expiry status
8. Detail view: full image, all fields, warranty info, edit & delete
9. Search by store name, item name, or date range
10. Onboarding: 3 screens explaining capture → review → reminders
11. Settings: notification toggle, default currency, clear data, app version

### Out of scope (v1) — write these down so you don't drift

- ❌ Cloud sync / multi-device (local-only is fine for v1)
- ❌ User accounts / login
- ❌ Receipt sharing (PDF/CSV export comes in v1.1)
- ❌ Categories beyond auto-tagging by store
- ❌ Multi-currency conversion
- ❌ Family/shared vaults
- ❌ Web version
- ❌ Apple/Google Wallet integration
- ❌ Charts, analytics, spending insights
- ❌ Receipt-from-email parsing
- ❌ In-app purchases / paywall (ship free first; monetize in v1.1 once retention is proven)

**Why no paywall in v1:** validate that people actually use it daily before charging. Adding the paywall is one week of work later — losing users to friction is permanent.

---

## 3. User Flow

```
First Launch
  └─ Onboarding (3 screens) → Permission prompts (camera, notifications)
       └─ Empty Vault screen → CTA "Scan your first receipt"

Capture Loop (the core daily flow)
  Vault → [+] FAB → Camera screen → Capture → Processing (1–4s)
    → Review screen (pre-filled fields, editable) → Save
    → (optional) Add warranty / return deadline → Save
    → Back to Vault, new receipt at top

Notification Loop
  Notification fires → Tap → Detail screen for that receipt → User can mark "handled"

Search Loop
  Vault → Search bar → Type query → Filtered list → Tap → Detail
```

The vault is the home base. Everything else is one or two taps away.

---

## 4. Screens (12 total)

| # | Screen | Purpose |
|---|---|---|
| 1 | Onboarding 1/2/3 | Camera-first capture / Auto-extracted fields / Warranty reminders |
| 2 | Permissions | Request camera + notifications with clear "why" |
| 3 | Vault (Home) | Chronological list of saved receipts; FAB to add |
| 4 | Camera | Native camera with capture button + flash + import-from-library |
| 5 | Processing | Brief loading state while OCR runs (2–5s) |
| 6 | Review/Edit | Form prefilled with extracted data, image preview at top |
| 7 | Warranty/Return | Optional step: pick period (preset chips: 1mo/3mo/6mo/1yr/2yr/custom) |
| 8 | Receipt Detail | Full image, all fields, warranty status, edit/delete |
| 9 | Search | Search bar + filtered results (by text or date range) |
| 10 | Settings | Notification toggle, default currency, clear data, about |
| 11 | Empty State | Friendly illustration when vault is empty |
| 12 | Error State | "Couldn't read this receipt — try again or fill in manually" |

That's it. If a screen isn't on this list, it doesn't exist in v1.

---

## 5. Data Models

Two tables. SQLite via `expo-sqlite` or `op-sqlite`.

```ts
// receipts
type Receipt = {
  id: string;              // uuid
  imageUri: string;        // local file path
  storeName: string;
  purchaseDate: string;    // ISO 8601
  total: number;
  currency: string;        // "PHP", "USD", etc.
  rawOcrText: string;      // full OCR output for re-search later
  warrantyExpiresAt: string | null;  // ISO 8601
  returnDeadlineAt: string | null;   // ISO 8601
  notes: string;           // user-editable freeform
  createdAt: string;
  updatedAt: string;
};

// receipt_items
type ReceiptItem = {
  id: string;
  receiptId: string;       // FK
  name: string;
  quantity: number;
  price: number;
};
```

**Why two tables, not one JSON blob:** you'll want to search by item name in v1, and migrating from blob → relational later is painful. Spend the 30 minutes now.

**Indexes:**
- `receipts(purchaseDate)` for vault sort
- `receipts(storeName)` for search
- `receipt_items(name)` for item-level search

**Image storage:** save to `FileSystem.documentDirectory + 'receipts/'`. Store only the path in the DB. Compress to ~1200px wide JPEG before saving (saves storage, faster OCR upload).

---

## 6. Architecture

### Stack decisions

| Layer | Choice | Why |
|---|---|---|
| Framework | **Expo (managed workflow)** | Solo dev, no native build pain, EAS Build handles signing/store uploads |
| Language | TypeScript | Catches half your bugs before you run the app |
| Navigation | `@react-navigation/native` + native-stack | Standard, well-documented |
| State | Zustand + React Query | Zustand for UI state (50 lines total). React Query is overkill here since data is local — use it only if you add cloud sync in v1.1. **For v1, plain Zustand + direct SQLite calls is enough.** |
| DB | `expo-sqlite` | Built into Expo, no native linking |
| Camera | `expo-camera` | Permissions, flash, focus all handled |
| Image manipulation | `expo-image-manipulator` | Compress and resize before upload |
| OCR | Google Cloud Vision API (DOCUMENT_TEXT_DETECTION) | Best accuracy on real-world receipts at low cost |
| Field extraction | Claude API (Haiku) **or** GPT-4o-mini | Pass OCR text → get structured JSON |
| Notifications | `expo-notifications` (local only in v1) | No server needed |
| Forms | `react-hook-form` + Zod | Lean, reliable, plays well with TS |
| Date handling | `date-fns` | Smaller than moment, tree-shakeable |
| Lists | `@shopify/flash-list` | Smooth scrolling on long vaults |
| Icons | `lucide-react-native` | Clean, modern, matches premium brand |
| Styling | Plain StyleSheet + a small theme file | NativeWind/Tamagui adds friction for solo dev v1 |
| Crash reporting | Sentry | 30 minutes to set up, saves hours later |
| Analytics | PostHog or Amplitude (free tier) | Track activation events only |

### Architecture pattern

Keep it boring. Three layers:

```
ui (screens + components)
  └─ uses → stores (Zustand)
                └─ uses → services (sqlite, ocr, notifications, files)
```

No Redux, no clean architecture, no DDD, no event bus. You'll regret each one of those in a solo project.

---

## 7. Folder Structure

```
lano/
├── app.json
├── eas.json
├── tsconfig.json
├── package.json
├── lano_project_plan.md          ← this file
├── .env.example
└── src/
    ├── App.tsx
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── types.ts
    ├── screens/
    │   ├── Onboarding/
    │   ├── Vault/
    │   ├── Camera/
    │   ├── Processing/
    │   ├── ReviewEdit/
    │   ├── WarrantySetup/
    │   ├── ReceiptDetail/
    │   ├── Search/
    │   └── Settings/
    ├── components/
    │   ├── ReceiptCard.tsx
    │   ├── ExpiryBadge.tsx
    │   ├── EmptyState.tsx
    │   ├── PrimaryButton.tsx
    │   └── ImagePreview.tsx
    ├── stores/
    │   ├── receiptsStore.ts
    │   └── settingsStore.ts
    ├── services/
    │   ├── db/
    │   │   ├── client.ts
    │   │   ├── migrations.ts
    │   │   └── receipts.ts
    │   ├── ocr/
    │   │   ├── vision.ts          ← Google Cloud Vision call
    │   │   └── extract.ts         ← LLM-based field extraction
    │   ├── notifications/
    │   │   └── scheduler.ts
    │   ├── files/
    │   │   └── images.ts          ← compress, save, delete
    │   └── api/
    │       └── client.ts
    ├── theme/
    │   ├── colors.ts
    │   ├── typography.ts
    │   └── spacing.ts
    ├── utils/
    │   ├── date.ts
    │   ├── currency.ts
    │   └── id.ts
    ├── hooks/
    │   ├── useReceipts.ts
    │   └── useNotificationPermissions.ts
    └── types/
        └── index.ts
```

---

## 8. Offline-First Storage

Lano is fundamentally an offline-first app. Capturing should never require internet.

**Strategy:**

1. **Capture flow always works offline.** User snaps photo → image saved locally → receipt created with `status: 'pending_ocr'`.
2. **OCR runs when connectivity is available.** If online at capture, run immediately. If offline, queue and run on reconnect.
3. **All reads are local.** Vault, search, detail — all from SQLite. Zero network calls in the read path.
4. **Notifications are scheduled locally.** No server.
5. **No cloud in v1.** Backup/restore comes in v1.1 (start with simple JSON export to Google Drive / Files app).

**Connectivity handling:**
- Use `@react-native-community/netinfo` to detect online/offline.
- Pending OCR jobs in a simple `ocr_queue` table; drain on reconnect.
- Show a subtle "Processing when online" badge on receipts awaiting OCR.

---

## 9. OCR & AI Approach

### Pipeline

```
1. Capture image (expo-camera)
2. Compress to 1200px wide JPEG, ~80% quality (expo-image-manipulator)
3. Save locally → create receipt row with status='pending'
4. POST image (base64) to Google Cloud Vision DOCUMENT_TEXT_DETECTION
5. Receive raw text + bounding boxes
6. POST raw text + a strict JSON schema prompt to Claude Haiku or GPT-4o-mini
7. Parse JSON → prefill review form
8. User confirms or edits → save final state, status='confirmed'
```

### Why two stages (Vision + LLM)?

- **Vision API** is excellent at *reading text* from messy receipts but doesn't structure it.
- **LLMs** are excellent at *structuring text* but expensive and slow if you ask them to do OCR from images.
- Two-stage = best accuracy + lowest cost (~₱0.30–0.80 per receipt).

### Field extraction prompt (strict JSON output)

```
You will receive raw OCR text from a receipt. Extract these fields and return ONLY valid JSON, no prose:

{
  "storeName": string,
  "purchaseDate": "YYYY-MM-DD" or null,
  "total": number or null,
  "currency": "PHP" | "USD" | "EUR" | etc,
  "items": [{ "name": string, "quantity": number, "price": number }]
}

Rules:
- If a field is unreadable, use null.
- Currency: infer from receipt. Default to "PHP" if no symbol/code present.
- Date: convert any format to ISO YYYY-MM-DD.
- Items: only include if line items are clearly readable. Skip if uncertain.

OCR text:
<<<
{rawText}
>>>
```

### Cost guardrails

- Free tier: 10 scans/day. Past that, return a "try again tomorrow" message. (You're not charging in v1, so you must cap costs.)
- Cache OCR results by image hash so duplicate scans don't double-bill.
- Log every API call with cost in your analytics — visibility is everything.

### Failure modes & fallbacks

- **Vision API down or no internet:** save receipt as image-only, mark `status='pending_ocr'`, retry on reconnect.
- **LLM returns malformed JSON:** retry once, then drop to manual entry with raw OCR text shown so user can copy fields manually.
- **Confidence is low (e.g., total parsed as 0):** flag in the review screen but don't block the user.

---

## 10. Notifications

`expo-notifications`, **local notifications only** for v1. No backend, no push servers.

### When to schedule

When user saves a receipt with a warranty or return deadline:

- Return deadline: notify 3 days before, and morning-of
- Warranty expiry: notify 14 days before, 3 days before, and morning-of

### Implementation

```ts
import * as Notifications from 'expo-notifications';

async function scheduleWarrantyReminders(receipt: Receipt) {
  if (!receipt.warrantyExpiresAt) return;
  const expiry = new Date(receipt.warrantyExpiresAt);
  const offsets = [14, 3, 0]; // days before
  for (const days of offsets) {
    const fireAt = new Date(expiry);
    fireAt.setDate(fireAt.getDate() - days);
    fireAt.setHours(9, 0, 0, 0);
    if (fireAt < new Date()) continue;
    await Notifications.scheduleNotificationAsync({
      content: {
        title: days === 0 ? 'Warranty expires today' : `Warranty expires in ${days} days`,
        body: `${receipt.storeName} — tap to view`,
        data: { receiptId: receipt.id },
      },
      trigger: { date: fireAt },
    });
  }
}
```

When a receipt is edited or deleted, cancel its existing notifications and re-schedule.

### Permissions

Ask **after onboarding**, not on first launch. Frame the prompt around the user benefit ("So Lano can warn you before warranties expire") to maximize opt-in rate.

---

## 11. Development Phases

Six weeks of focused solo work, two-week buffer.

### Phase 0 — Setup (Days 1–3)
- Expo project scaffold with TS
- EAS Build configured
- Sentry + PostHog wired up
- SQLite migrations skeleton
- Theme, fonts, base components (Button, Card, EmptyState)

### Phase 1 — Capture & Storage Loop (Week 1–2)
- Camera screen working
- Image compression + local save
- SQLite tables created
- Vault list shows saved receipts (no OCR yet — manual fields)
- Receipt detail screen
- Edit and delete

**Milestone:** You can add a receipt manually, see it in the vault, edit it, delete it. Without OCR, the app is already usable. Don't move on until this loop is solid.

### Phase 2 — OCR Pipeline (Week 3)
- Cloud Vision integration
- LLM extraction service
- Review/edit screen with prefilled fields
- Error states and manual fallback
- Image hash cache to prevent duplicate billing
- Cost logging

**Milestone:** Snap a real receipt, get accurate fields back in under 5 seconds, save to vault.

### Phase 3 — Warranty & Notifications (Week 4)
- Warranty/return setup screen with preset chips
- Notification scheduling logic
- Deep link from notification → receipt detail
- Notification toggle in settings

### Phase 4 — Search & Polish (Week 5)
- Search screen with text + date filters
- Empty states for vault and search
- Onboarding screens
- Permission flows
- Settings screen

### Phase 5 — QA, Beta, Submit (Week 6)
- TestFlight / Play Store internal testing track
- 5–10 beta users from your network
- Fix top 5 bugs
- App Store assets (screenshots, description, privacy policy)
- Submit

### Buffer (Weeks 7–8)
Reality buffer. You will need it.

---

## 12. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| OCR accuracy on faded thermal receipts | High | High | Always show review/edit step; never auto-save without user confirmation. Track accuracy in analytics. |
| Vision API + LLM costs on a free product | Medium | High | Hard cap at 10 scans/day for v1. Cache by image hash. Add paywall in v1.1 before opening floodgates. |
| Notifications get killed by aggressive Android battery optimizers (common on Xiaomi, Oppo, Vivo in PH) | High | Medium | Show users a one-time tip on first save: "If you're on Xiaomi/Oppo, allow Lano to run in background." Don't try to fix this technically — it's a manufacturer issue. |
| Local-only storage means data loss if user reinstalls | Medium | High | Add JSON export to Files/Drive in v1.1. For v1, document this clearly in onboarding so it's not a surprise. |
| Apple rejection for "limited functionality" | Low | Medium | Polish onboarding and ensure no empty states feel broken. v1 has enough functionality to pass review. |
| You burn out at week 4 chasing edge cases | High | High | Stick to the scope above. Every "wouldn't it be nice if…" is a v1.1 candidate, not v1. |
| LLM returns hallucinated values (e.g., wrong total) | Medium | Medium | Always show user the field for confirmation. Log discrepancies between OCR raw text and LLM output. |

---

## 13. Testing Checklist

Pragmatic, not comprehensive. You're solo.

### Manual smoke test (run before every TestFlight build)
- [ ] Capture a real receipt → review → save → appears in vault
- [ ] Edit a saved receipt → changes persist
- [ ] Delete a saved receipt → vault updates immediately
- [ ] Add warranty → notification scheduled (verify with `Notifications.getAllScheduledNotificationsAsync()`)
- [ ] Tap scheduled notification → opens correct receipt detail
- [ ] Search by store name returns expected results
- [ ] Search by item name returns expected results
- [ ] Force-close app → re-open → vault data still there
- [ ] Airplane mode → capture → OCR queues → reconnect → OCR completes
- [ ] Permission denial flows: camera denied, notifications denied
- [ ] Onboarding only shows once

### Automated (light)
- Unit tests for date utilities, currency parsing, OCR JSON parsing
- One snapshot test per top-level screen
- Skip E2E in v1. Maestro is great but not worth the setup time for v1.

### Device matrix (minimum)
- 1 iPhone (latest iOS), 1 iPhone (one version old)
- 1 Android (Pixel or stock), 1 Android (Xiaomi/Samsung — these are the dominant PH brands)
- 1 small screen device (iPhone SE or 4.7" Android)

### Real-world receipt test set
Build a folder of 30 reference receipts. Goal: 90%+ extraction accuracy on this set.
- 10 from PH stores: SM, Robinsons, Mercury Drug, Puregold, 7-Eleven, Watsons, Jollibee, Ace Hardware, National Bookstore, Shopwise
- 10 international: Walmart, Target, Tesco, Costco, IKEA, Apple Store, Amazon receipt PDF
- 10 hard cases: faded thermal, wrinkled, partially photographed, low light, two receipts in one frame, handwritten amount, foreign language, very long, very short, screenshot of digital receipt

Track accuracy per store. Patterns will emerge.

---

## 14. Play Store v1 Checklist

### App Store Connect / Play Console assets
- [ ] App name: **Lano**
- [ ] Subtitle (iOS, 30 char): **Scan receipts. Track warranties.**
- [ ] Short description (Play, 80 char): **Snap, store, and protect every receipt. Never miss a warranty deadline.**
- [ ] Full description (incorporates: tagline, 3 main benefits, list of features, privacy promise that data stays on device)
- [ ] App icon: 1024x1024 PNG, no transparency, no rounded corners (stores apply them)
- [ ] Screenshots: 5–8 per platform, with text overlay highlighting one benefit each
  - Screen 1: Tagline + hero shot of vault
  - Screen 2: Camera capture
  - Screen 3: Auto-filled review screen
  - Screen 4: Warranty reminder notification
  - Screen 5: Search
- [ ] Promo video (optional, 15–30s) — skip for v1, add for v1.1

### Compliance
- [ ] Privacy policy URL (required even if no data leaves device)
- [ ] Data safety form (Play): declare camera, photos, notifications usage; declare any data sent to Vision/LLM APIs
- [ ] iOS privacy nutrition labels: same declarations
- [ ] Age rating: 4+ / Everyone
- [ ] Permissions strings in `Info.plist` and `AndroidManifest.xml`:
  - Camera: "Lano uses your camera to scan receipts."
  - Photo library: "Lano lets you import receipt images you've already taken."
  - Notifications: "Lano reminds you before warranties and return deadlines expire."

### Build
- [ ] EAS build for iOS (TestFlight) — passes
- [ ] EAS build for Android (internal track) — passes
- [ ] Sentry source maps uploaded for both
- [ ] Version 1.0.0, build number 1
- [ ] Bundle identifiers locked in: `com.lano.app` (or your reverse domain)

### Pre-submit
- [ ] At least 5 beta testers have used the app for 1+ week without crash reports
- [ ] App icon, splash screen render correctly on all 4 test devices
- [ ] First-launch flow completed end-to-end on all test devices
- [ ] Notifications fire correctly on locked screen, both platforms
- [ ] Sentry shows zero unresolved issues
- [ ] Cost dashboard reviewed: per-user OCR cost is sustainable

### Post-submit
- [ ] Set up a simple landing page at `lano.app` or `getlano.com` with App Store + Play badges
- [ ] Set up `support@lano.app` email
- [ ] One-page changelog doc for v1.1 ideas (paywall, cloud backup, family sharing, BIR export)

---

## 15. Decision Log

When you change direction, append the decision here so future-you knows why.

- **2026-05-05** — Plan created. Local-only storage for v1. Free with hard cap of 10 scans/day. Paywall deferred to v1.1.
- **2026-05-05** — Switched navigation from manual `@react-navigation/native` + native-stack (per §6) to **Expo Router** (file-based routing under `app/`). Reason: project was scaffolded with Expo Router, which is the current Expo default and uses `react-navigation` under the hood; ripping it out added friction with no real upside. Non-routing code still lives under `src/` per §7. Route files in `app/` are thin shims that delegate to screen components in `src/screens/`.

---

## 16. v1.1 Backlog (parking lot — do NOT build in v1)

So you can stop thinking about these.

- Cloud backup (Drive / iCloud)
- JSON / PDF / CSV export
- Subscription tier: unlimited scans, cloud sync, family sharing
- BIR-friendly export for Filipino freelancers
- Web companion (read-only vault)
- Receipt categories beyond store inference
- Apple Wallet pass for warranty cards
- Email forwarding (`receipts@yourname.lano.app` → auto-import)
- Multi-currency conversion
- Spending insights (only if a real user asks for it)

---

**Build the loop. Ship in 6 weeks. Iterate from real usage, not from speculation.**
