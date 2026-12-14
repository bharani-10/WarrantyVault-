const fs = require('fs');
const p = 'README.md';
let md = fs.readFileSync(p, 'utf8');
const eol = md.includes('\r\n') ? '\r\n' : '\n';
let fixes = 0;
function fix(label, from, to) {
  const F = from.split('\n').join(eol);
  const T = to.split('\n').join(eol);
  if (!md.includes(F)) { console.log('NOT FOUND:', label); return; }
  if (md.split(F).length - 1 !== 1) { console.log('NOT UNIQUE:', label); return; }
  md = md.replace(F, T); fixes++; console.log('FIXED:', label);
}

// 1. Folder tree: add client public icons.svg + src assets + App.css
fix('tree client public/src',
`│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── App.jsx
│       ├── index.css`,
`│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   └── src/
│       ├── App.css
│       ├── App.jsx
│       ├── assets/
│       │   ├── hero.png
│       │   ├── react.svg
│       │   └── vite.svg
│       ├── index.css`);

// 2. Tree intro: evidence/ + generator scripts now tracked
fix('tree intro',
`This tree describes the application files tracked in the repository; dependency folders and generated build output are omitted.`,
`This tree describes the application files tracked in the repository; dependency folders and generated build output are omitted. Assessment evidence lives under \`evidence/\` (see [Evidence and Testing](#evidence-and-testing)) and two report-generator scripts (\`scripts-generate-code0-report.cjs\`, \`scripts-update-readme.cjs\`) are kept at the repo root.`);

// 3. Prerequisites: remote now exists
fix('prerequisites remote',
`- A GitHub repository URL to clone. No Git remote was configured in this workspace at inspection time.`,
`- Git (to clone) and a MongoDB connection. Public repository: https://github.com/bharani-10/WarrantyVault-`);

// 4. Clone instructions: real URL
fix('clone placeholder',
`Replace the placeholder with the actual repository URL after it has been published:

\`\`\`powershell
git clone <your-public-repository-url>
cd WarrantyVault
npm run install:all
\`\`\``,
`\`\`\`powershell
git clone https://github.com/bharani-10/WarrantyVault-.git
cd WarrantyVault-
npm run install:all
\`\`\``);

// 5. Deployment section: remote exists, still no hosted demo
fix('deployment stale',
`No deployment manifest, hosted application URL, or Git remote was configured in the inspected repository. The application is currently documented for local development only. Add the public repository URL and a real deployed demonstration URL here after publishing/deploying them; do not use placeholder URLs as submission links.`,
`Public repository: https://github.com/bharani-10/WarrantyVault- (branch \`master\`).

No deployment manifest or hosted application URL is configured yet. The application is currently documented for local development only. Add a real deployed demonstration URL here only after deploying it; do not use placeholder URLs as submission links.`);

// 6. Known limitations: remote/screenshots status
fix('limitations stale',
`- No screenshots, public GitHub remote, or hosted application URL are present in the inspected repository.`,
`- No UI screenshots are tracked yet (capture list: \`evidence/MANUAL-SCREENSHOT-CHECKLIST.md\`). The public GitHub repository exists (see Deployment and Submission Links), but there is no hosted demo URL.`);

// 7. Future enhancements: stale repo/demo wording
fix('future stale',
`deploy the app with a public repository/demo link.`,
`deploy the app with a hosted demo link.`);

fs.writeFileSync(p, md);
console.log('Applied', fixes, 'fixes (EOL=' + JSON.stringify(eol) + ')');
