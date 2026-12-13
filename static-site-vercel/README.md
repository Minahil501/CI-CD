# Static Website on Vercel (GitHub Actions CI/CD)

A simple static website deployed to Vercel automatically. Every push to `main`
triggers a GitHub Actions pipeline that deploys the site and then runs a JMeter load test.

## Project structure
```
index.html, style.css, script.js   the website
assets/images/                     put images here
.github/workflows/deploy.yml       CI/CD pipeline (deploy + load test)
tests/load-test.jmx                JMeter load test plan
```

## One-time setup
1. Install the Vercel CLI: `npm install -g vercel`
2. Run `vercel login`, then `vercel link` inside this folder.
3. Open `.vercel/project.json` and copy `orgId` and `projectId`.
4. Create a token in Vercel: Account Settings -> Tokens.
5. In GitHub: Settings -> Secrets and variables -> Actions
   - Secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
   - Variable: `SITE_HOST` (your Vercel domain without `https://`, e.g. `my-site.vercel.app`)
6. Push to `main`. Check the Actions tab.

## Daily use
Edit the site, then:
```
git add .
git commit -m "Update site"
git push
```
The pipeline deploys the change to the live site automatically.

## Load test
The `load-test` job runs `tests/load-test.jmx` (20 users, 10 requests each) against
`SITE_HOST`. Download the `jmeter-report` artifact from the workflow run and open
`report/index.html`.
