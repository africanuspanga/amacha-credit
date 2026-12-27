# Amacha Credit website concept

A design concept for Amacha Credit, a microfinance company in Tanzania. It is not the official website. The application and contact forms do not send or store anything, and search engines are asked not to index it.

## Run it

Needs Node 22 or later.

```
npm install
echo "GROQ_API_KEY=your_key" > .env.local
npm run dev
```

The site works without a key, but the assistant will only show a phone number. Get a key at https://console.groq.com. Never commit it.

## Where things are

- `lib/company.ts`: contacts, hours, team, questions and answers
- `lib/loans.ts`: the four loans, their limits and documents
- `lib/calc.ts`: repayment formula, 3.5% a month on the reducing balance
- `components/calculator.tsx`: the loan calculator, used on `/calculator`, the home page and every loan page
- `components/promos.tsx`: the scrolling offers on the home page
- `lib/assistant.ts`: what the assistant knows and the tools it can use
- `app/api/chat/route.ts`: the assistant's server route
- `content/`: branches, articles and legal pages

## The assistant

It answers in Swahili and English, works out instalments, finds branches, lists documents and opens a prefilled application. Questions go to Groq to be answered. The request limit is held in memory, so a production site needs a shared store and a paid Groq plan.

## Content and images

Text, logos, staff photos and most images come from amachacredit.co.tz and belong to Amacha Credit. The Mipango Loan photo is from Unsplash.
