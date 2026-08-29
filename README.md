# MyPawsona

A simple mobile-friendly prototype that lets you create a personality for your pet and generate a short first-person message — no AI API, auth, database, or voice features.

## What’s included

- Pet name field
- Species selector (dog / cat / other)
- Exactly three selectable personality traits
- **What Would My Pet Say?** button
- Result card with a locally generated message

## Files

| File | Role |
| --- | --- |
| `src/App.tsx` | UI: form, trait picker, submit, result card |
| `src/messageGenerator.ts` | Local message templates + `generatePetMessage()` |
| `src/App.css` | Layout and mobile-friendly styles |
| `src/index.css` | Fonts and CSS variables |
| `src/main.tsx` | React entry point |
| `index.html` | HTML shell |

## How the message generator works

`generatePetMessage(name, species, traits)` in `src/messageGenerator.ts`:

1. Picks a random **species hook** (dog / cat / other flavor).
2. For each of the three selected traits, picks a random **trait line**.
3. Appends a short closer that includes the pet’s name.

Everything is template-based and runs in the browser — no network calls.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Quick test

1. Enter a pet name (e.g. `Mochi`).
2. Choose a species.
3. Select exactly three traits.
4. Click **What Would My Pet Say?**
5. Confirm a first-person message appears in the result card.
6. Click again to see a new variation (random picks from the templates).

### Production build

```bash
npm run build
npm run preview
```
