# RHP Command Center

Vehicle inventory automation dashboard for RHP Motorcar Group.

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

### Deploy to Netlify
- **Drag & Drop**: Upload the `dist/` folder at [app.netlify.com/drop](https://app.netlify.com/drop)
- **Git Deploy**: Push to GitHub, connect repo in Netlify (auto-configured via `netlify.toml`)
- **CLI**: `npx netlify-cli deploy --prod --dir=dist`

### Deploy to Vercel
```bash
npx vercel --prod
```
