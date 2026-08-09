# ATTEND3D

A local-first college attendance self-tracker built from the supplied product requirements.

Requires Node.js 18+.

## Use it (no server — just open the file)

**Double-click `index.html`.** It is a single self-contained file (all JS/CSS inlined)
that runs in any browser — no server, works offline, no internet needed.

After changing any code, regenerate it:

```bash
npm install
npm run build
```

`npm run build` rebuilds from `dev.html` and copies the result onto `index.html`
automatically.

## Develop (with hot reload)

```bash
npm run dev
```

This opens `http://localhost:5173/dev.html` with live reload. `dev.html` is the
source entry; `index.html` is the generated standalone build, so always edit code in
`src/` and build after.

## Preview the build over HTTP

```bash
npm run preview
```

## Included

- No login/backend
- Browser LocalStorage persistence
- Add/delete subjects
- Fast present/absent entry
- Daily history and editable day records
- Calendar activity tracker
- Streak calculation
- Target attendance settings
- Skip/recovery calculators
- JSON export/import
- Reset with confirmation
- Six working themes
- Responsive desktop/mobile UI
- Interactive Three.js attendance orb
- Recharts dependency is included for future chart expansion

The app intentionally keeps all normal attendance functionality local to the browser.
