# Contact API (Express + Nodemailer)

## Setup
```bash
cd api
npm i
```

## Environment variables
Set these before running:

- SMTP_HOST
- SMTP_PORT (e.g. 587)
- SMTP_USER
- SMTP_PASS
- TO_EMAIL (optional; defaults to adfbflores@outlook.com)

## Run
```bash
npm run dev
```

## Connect frontend
Open `js/main.js` and set:

```js
const CONTACT_API_URL = "http://localhost:8787/api/contact";
```
