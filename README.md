# unravel_web

"devDependencies": {
"eslint": "^8",
"eslint-config-next": "15.0.2",
"postcss": "^8",
"tailwindcss": "^3.4.1"
}

Remove-Item -Recurse -Force .\node_modules

> > Remove-Item -Force .\package-lock.json
> > npm cache clean --force
> > npm install --legacy-peer-deps
