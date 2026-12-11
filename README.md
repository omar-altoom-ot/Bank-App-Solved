# Bank App
A beginner React exercise using components, props, useState, useEffect, map, filter, controlled inputs and localStorage.

## Run
```sh
npm install
npm run dev
```

Four sample accounts are loaded initially. Add and delete accounts; the count updates automatically. Browser storage retains the changes after refresh. Account numbers are six digits and unique. This is a demo, not a real banking system; do not enter real financial information.

## Assignment checklist
- Home contains Header, Main and Footer.
- Main displays accounts as cards using map().
- AccountForm adds accounts through controlled inputs.
- Home stores accounts and numberOfAccounts in state and updates both on add/delete.
- localStorage preserves accounts after reload.

## GitHub submission
Create an empty repository named `Bank App` (GitHub may normalize it to `Bank-App`), then run:
```sh
git init
git add .
git commit -m "Complete bank app assignment"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
