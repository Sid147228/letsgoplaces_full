# LetsGoPlaces AI — internal mock build

Next.js itinerary planner for Lets Go Places. This branch builds the full product surface with dummy providers so real keys can be linked later.

## Run mock version

```bash
cp .env.example .env.local
npm install
npm run build
npm run start
```

Mock mode (`MOCK_MODE=true`, `NEXT_PUBLIC_MOCK_MODE=true`) provides:
- Dummy AI itineraries with labelled estimates and official-source warnings
- Dummy Stripe checkout/portal/webhooks in GBP: Free £0/1, Silver £6/10, Gold £15/unlimited fair use
- Dummy maps/routing, email, deals and clearly labelled sample reviews
- Demo session cookie, server-side quotas and rate limits
- In-memory trips/waitlist/usage (resets when server restarts)
- Landing, planner, dashboard, itinerary edit/regenerate/share/delete, JSON/PDF export, admin aggregates, legal stubs

Mocks are internal only and must not be presented publicly as live AI, billing, reviews, prices or availability.

## QA

Start the app on port 3100, then:

```bash
BASE_URL=http://127.0.0.1:3100 npm run qa:mock
```

## Link real services later

Set real values in the hosting provider (never commit secrets), set mock flags to `false`, run Prisma migrations, and implement/verify live provider adapters:
- `DATABASE_URL` Postgres + `npx prisma migrate deploy`
- `NEXTAUTH_SECRET`, Google OAuth client
- AI provider key + budget cap + strict schema/places verification
- Stripe products/prices, Checkout/portal, signed webhooks, VAT/refund/cancel policy
- Mapbox or Google Maps key + routing/place IDs
- Resend domain/from address
- Vercel (or equivalent server host) + letsgoplaces.co.uk DNS

The repository layer uses Prisma/Postgres outside mock mode. Billing/AI/maps live adapters deliberately fail closed until configured and verified, rather than pretending dummy responses are live.
