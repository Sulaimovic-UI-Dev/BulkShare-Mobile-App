# BulkShare Mobile App

BulkShare is a React Native and Expo frontend for a foodstuff group-buying and
sharing platform. It uses Expo Router for file-based navigation.

## Project status

This repository contains a frontend demonstration. It is not connected to an
authentication, payments, seller-verification, pricing, orders, pickup,
redemption, or delivery backend.

## Included screens

- Splash, Welcome, Login, Sign Up, and Forgot Password.
- Home, Groups, and Food Details.
- Payment demonstration and sample Orders.
- Pickup, Redemption, and Delivery demonstrations.
- Profile, Verified Sellers, and Live Prices.

## Demo limitations

- Login and sign-up validate input locally; they do not authenticate a user or
  create an account. Password recovery and Google/Apple sign-in are not
  connected.
- Payment details and submission are demonstrations only. No money is
  transferred and no receipt is sent to a service.
- Orders, pickup, redemption, and delivery use sample information and local
  demonstration states. They do not update a real order or schedule a
  collection or delivery.
- Seller listings are fictional. Live Prices shows sample prices, not current
  market data.
- Profile edits and preferences are local demonstration state, not backend
  account settings.

## Run the app

From the `bulk1` project directory:

```bash
npm install
npx expo start
```

Scan the development server's QR code with Expo Go, or launch an available
simulator or development build.

## Project structure

- `src/app/` contains the Expo Router routes.
- `src/components/` contains shared UI components.
- `src/constants/theme.ts` contains BulkShare colors and design tokens.
- `assets/images/` contains the approved BulkShare logo and app artwork.
