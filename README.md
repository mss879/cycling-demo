# Cadence — Cycling Fit & Coaching (Prototype)

A demo for a cycling studio: clients get **measured** (manually or with a beta
**camera scan**) and **matched** to gear sizes + a coaching plan. Coaches/admins
review every submission on a dashboard.

Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Supabase**
(optional — falls back to local storage so the demo always runs).

---

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

- **Client flow:** `/fit` — details → measurements (Manual / Camera Beta) → review → recommendations
- **Admin board:** `/admin` — passcode `cycling2026` (configurable in `.env.local`)

> The camera scan needs `localhost` or HTTPS for webcam access. Anywhere else,
> use the **Upload photo** button — it works the same way.

---

## How the camera "beta" measurement works

There's no server or heavy ML — it's deterministic and works offline:

1. **Reference object for scale.** You include a standard bank/credit card in the
   photo. Every such card (ISO/IEC 7810 ID-1) is exactly **85.6 mm** on its long
   edge, which gives an absolute mm-per-pixel scale.
2. **Calipers.** You drag a second line across the body part (heel→toe, etc.).
   Real length = pixel length × scale.
3. **Edge snapping.** "Snap to edges" runs a Sobel gradient pass and pulls each
   marker onto the nearest crisp edge. You can nudge any point for the final word.
4. **Confidence score** is derived from edge sharpness under the markers and the
   segment length.

A reference object is the single biggest accuracy lever for real-world photo
measurement, which is why the card is central. Head circumference is estimated
from head width using an anthropometric ratio and is clearly labelled an estimate.

---

## Connecting Supabase (optional but recommended for the demo)

The app shows a **real, persisted submission** in the backend when Supabase is
configured. Without it, submissions persist in the browser's local storage and
the admin board still works.

1. Create a project at <https://supabase.com>.
2. **Settings → API** and copy the values into `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```

3. Run the migration: **SQL Editor → New query**, paste the contents of
   [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql), Run.
4. Restart `npm run dev`. The badge in the app footer/admin will read **Supabase**.

The migration creates a `submissions` table with permissive RLS policies so the
public anon key can insert/read directly (no backend server). **Tighten the RLS
policies before any real deployment.**

---

## Project structure

```
src/
  app/
    page.tsx            landing
    fit/page.tsx        client fitting flow
    admin/page.tsx      coach/admin dashboard
  components/
    fit/                ContactStep, MeasureStep, ManualMeasure,
                        CameraCapture, Review/Result, Recommendations
    admin/              AdminDashboard, SubmissionDetail
  lib/
    types.ts            domain types
    supabase.ts         optional client
    db.ts               data layer (Supabase OR localStorage)
    recommend.ts        sizing + recommendation engine
    measure.ts          geometry + computer-vision helpers
    seed.ts             sample submissions for the local demo
supabase/migrations/0001_init.sql
.env.local              <-- add your Supabase keys here
```
