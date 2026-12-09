# Andaaz Se

**Paati's recipes, in real measurements.**

Andaaz Se is a frontend web application where users record or upload audio of a grandmother cooking while speaking Tamil or Tanglish. The app sends the audio to an AWS backend (Amazon Transcribe, Amazon Bedrock, and Strands Agent) and converts traditional imprecise measures like *"oru kai paruppu"* or *"lemon size tamarind"* into exact gram measurements with live scaling controls.

---

## Tech Stack

- **React 19 + Vite + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router v7** (`react-router-dom`)
- **Lucide Icons** (`lucide-react`)
- Fonts: **Fraunces** (headings) & **Inter** (body) via Google Fonts

---

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server (runs in **Mock Mode** by default when `VITE_API_BASE_URL` is unset):

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build
   ```

   Static output is written to `dist/`.

---

## Environment Variables

Copy `.env.example` to `.env` if you want to customize settings:

```env
# Base URL of your AWS API Gateway / backend (leave empty to use mock mode)
VITE_API_BASE_URL=

# Set to "true" to force mock mode even if VITE_API_BASE_URL is provided
VITE_USE_MOCK=true
```

### Switching between Mock API and Real AWS API

- **Mock Mode** (default for hackathon demos / offline testing):
  - Either leave `VITE_API_BASE_URL` empty **or** set `VITE_USE_MOCK=true`.
  - `src/lib/mockApi.ts` simulates the full upload -> transcribe -> transcript review -> Strands Agent clarification -> Paati's Sambar recipe flow with ~2-second stage transitions.
- **Real AWS Backend Mode**:
  - Set `VITE_API_BASE_URL=https://your-api-id.execute-api.ap-south-1.amazonaws.com/prod`
  - Set `VITE_USE_MOCK=false` (or remove `VITE_USE_MOCK`).
  - Restart Vite (`npm run dev`) or rebuild (`npm run build`).

---

## Backend API Contract (`src/lib/api.ts`)

| Endpoint | Method | Request | Response |
| --- | --- | --- | --- |
| `/upload-url` | `POST` | `{ filename, contentType }` | `{ uploadUrl, audioKey, jobId }` |
| `uploadUrl` (S3 presigned) | `PUT` | Raw audio binary | `200 OK` |
| `/process` | `POST` | `{ jobId, audioKey, recipeName, servings }` | `{ jobId }` |
| `/status/{jobId}` | `GET` | — | `{ stage, transcript?, clarification?, recipeId?, error? }` |
| `/clarify` | `POST` | `{ jobId, clarificationId, answer }` | `{ ok: true }` |
| `/recipe/{id}` | `GET` | — | `Recipe` |
| `/recipes` | `GET` | — | `Recipe[]` |
| `/recipes` | `POST` | `Recipe` | `{ id }` |

---

## Deploying to AWS Amplify

1. Push this repository to GitHub / CodeCommit / GitLab.
2. Open **AWS Amplify Console** -> **Create new app** -> connect your repository.
3. Amplify build settings (`amplify.yml` or console settings):
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
4. Add environment variables in **App settings -> Environment variables**:
   - `VITE_API_BASE_URL`: your API Gateway URL (or leave empty / set `VITE_USE_MOCK=true` for a standalone demo deployment)
   - `VITE_USE_MOCK`: `false` (for real backend) or `true` (for demo mode)
5. **Configure SPA Rewrite Rule** in **App settings -> Rewrites and redirects** so React Router deep links (`/record`, `/recipe/:id`, `/book`, etc.) work on refresh:
   - Source address: `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`
   - Target address: `/index.html`
   - Type: `200 (Rewrite)`
6. Deploy!

---

## Project Structure

```text
src/
  components/
    AudioRecorder.tsx    # MediaRecorder API capture, timer, waveform & playback
    ClarifyCard.tsx      # Strands Agent clarification prompt card
    ErrorCard.tsx        # Reusable error banner with "Try again"
    KolamDivider.tsx     # South Indian kolam-inspired SVG divider
    Layout.tsx           # Header navigation, skip link & footer
    LoadingCard.tsx      # Reusable warm loading card
    ProcessStepper.tsx   # Vertical 5-stage progress stepper (aria-live)
  context/
    AppStateContext.tsx  # React state for active job metadata & saved recipes
  lib/
    api.ts               # Typed API client switching between real & mock API
    mockApi.ts           # Full end-to-end mock backend simulation
    scale.ts             # Unit-safe scaling by (servings / baseServings) * handFactor
  pages/
    BookPage.tsx         # /book — Saved recipes grid & empty state
    HomePage.tsx         # / — Hero & primary CTAs
    ProcessingPage.tsx   # /processing/:jobId — Polling stepper & clarify flow
    RecipePage.tsx       # /recipe/:id — Recipe card, live sliders, print & share
    RecordPage.tsx       # /record — Voice recording & audio upload
    TranscriptPage.tsx   # /transcript/:jobId — Editable Tamil/English check
  types/
    recipe.ts            # Shared TypeScript interfaces
```
