# APOCALYPSE DESKTOP — Monthly cloud budget plan

## Approved planning ceiling
- Monthly user budget: 15,000–20,000 XOF.
- Hard planning ceiling: 20,000 XOF per calendar month.
- Expected lightweight desktop use: up to 7 hours/day (about 210 hours/month).
- Lightweight browser/PWA use must not depend on a paid cloud machine.

## Initial paid-workstation allowance
Use a GPU workstation only for scheduled Unity Editor sessions. A preliminary planning example is 40 GPU hours/month, not a guaranteed quota or provider commitment.

At a reference rate of USD 0.56/hour for a Paperspace RTX 4000 machine:
- 40 compute hours: USD 22.40.
- Example 50 GB block storage maximum: USD 5/month.
- Subtotal: USD 27.40, approximately 16,550 XOF at 604.95 XOF/USD.
- Taxes, card/payment fees, currency conversion spreads, IP/add-ons, and other provider charges may increase the total.

This is a cost illustration only. It does not establish that this exact machine, region, account, or payment method is available to the user.

## Mandatory safeguards before activation
1. Do not create an account subscription, trial, VM, disk, IP, or other billable resource without explicit user approval.
2. Before approval, show provider, region, exact machine configuration, compute rate, storage and network charges, taxes/fees where known, billing behavior while stopped, and cancellation/deletion steps.
3. Require a user-set monthly cap no higher than 20,000 XOF and translate it conservatively into provider currency.
4. Enforce budget checks on the backend before every start or extension. Never rely on frontend-only limits.
5. Set a session timer and idle auto-stop; show a visible running indicator and estimated spend.
6. Default to stopped. Verify stop/delete behavior before enabling paid sessions.
7. Stop new sessions before the cap is reached to leave room for storage, tax and exchange-rate variance. Never silently overrun the cap.
8. Keep provider credentials server-side. Never request or store the user's card number, CVV, passwords, or provider secrets.

## Product modes
- Everyday mode: local PWA and free learning tools; can be used for the user's daily study time without renting a cloud PC.
- Unity workstation mode: a real remote Windows/Linux desktop only after a provider and Unity compatibility are verified; limited to the approved monthly usage allowance.
- A browser simulation is not a real operating-system desktop and does not run Unity Editor locally on Android.

## Current status
Planning only. The backend is a non-provisioning scaffold. No provider is connected and no paid service is active.
