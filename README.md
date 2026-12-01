# Suraj's Portfolio

## Running it locally

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/surajsureshkumar/portfolioWebsite.git
cd portfolioWebsite
npm install
cp -r src/data_dummy src/data
npm run dev
```

Open http://localhost:3000.

The `cp` step is required: the site reads its content from `src/data/`, which is
gitignored, so that folder does not come with the clone. `src/data_dummy` is the
template with the same files and placeholder values. Edit the files in
`src/data/` to change what the site shows.
