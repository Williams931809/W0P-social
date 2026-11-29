# W0P — Your Number. Your World.

Social platform by W0P Technology Limited.

## Launch scope

- Account registration and login
- Permanent unique W0P-1234567 digital number (seven digits, not a telecom number)
- User profiles and search
- Text, photo and short-video feed
- Following and connections
- Private messaging
- Interest-based Explore
- First Seven suggested connections
- W0P Knock with consent-based voice and video calls
- Spotlight creator discovery
- Live World: lightweight interactive community spaces (no livestreaming at launch)

## Proposed infrastructure

- Cloudflare Workers and Static Assets: app and API
- Cloudflare D1: relational records and number assignment
- Cloudflare R2: uploaded media
- Cloudflare Durable Objects: realtime messaging and presence
- WebRTC / Cloudflare RealtimeKit: calls (cost and availability must be checked)
- Video delivery: evaluate Cloudflare Stream costs before enabling uploads

## Core safety and privacy

Numbers are unique, permanent, never reassigned and do not expose phone numbers. Users control who may contact them; block/report tools, moderation, rate limits and secure authentication are required before public onboarding.

## Status

Planning scaffold only. No backend, calls, or user-facing features are implemented yet.
