# CampusStore - Assignment 1

Static home screen for CampusStore, a campus essentials app. Built with Expo, React Native and TS.

## What is on the screen

- Header with the app name, the tagline "Ready for your next class" and the campus location, laid out in a row with `flexDirection: 'row'`
- Search box (a plain TextInput with a placeholder, not wired up yet)
- A ScrollView with the "Shop by Category" title and a short intro

## Concepts used

Expo, View, Text, SafeAreaView, StyleSheet, Flexbox, ScrollView, TextInput

## Folder structure

```text
01/
├── app.json
├── package.json
├── tsconfig.json
├── assets/
└── src/
    └── app/
        ├── _layout.tsx
        └── index.tsx
```

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone, or press `w` to open it in the browser.

![alt text](image.png)