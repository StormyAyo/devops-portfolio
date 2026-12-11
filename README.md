# DevOps Portfolio (Next.js + Tailwind)

Edit `lib/data.ts` for all content. Put your resume at `public/resume.pdf`.

## Run locally
```bash
npm install
npm run dev   # http://localhost:3000
```

## Push to GitHub
```bash
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<you>/devops-portfolio.git
git push -u origin main
```

## Deploy on Vercel
1. Go to vercel.com/new and sign in with GitHub.
2. Import the `devops-portfolio` repo. Framework is detected as Next.js; keep the defaults.
3. Click Deploy. Every push to `main` redeploys automatically.
