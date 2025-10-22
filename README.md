# Toolbox Challenge - React Native

App móvil para visualizar carruseles de películas con autenticación y reproductor de video.

## Requisitos

- Node.js 20.x
- npm
- Para iOS: Xcode y CocoaPods
- Para Android: Android Studio y emulador configurado

## Instalación

Clonar el repo:

```bash
git clone <repo-url>
cd toolbox-challenge
```

Instalar dependencias:

```bash
npm install
```

## iOS

Instalar pods:

```bash
cd ios && pod install && cd ..
```

Levantar en simulador:

```bash
npm run ios
```

Si da error, limpiar y volver a intentar:

```bash
cd ios && rm -rf Pods Podfile.lock && pod install && cd ..
npm run ios
```

## Android

Asegurarse de tener el emulador corriendo, luego:

```bash
npm run android
```

Si da error de Gradle, limpiar cache:

```bash
cd android && ./gradlew --stop && cd ..
rm -rf android/.gradle android/app/.cxx android/app/build android/build
npm run android
```

## Stack

- React Native (Expo)
- Redux Toolkit (estado global)
- React Query (fetch y cache)
- Axios (API client)
- React Navigation
- expo-secure-store (storage seguro)
- react-native-video (reproductor)

## Estructura

```
src/
├── api/              API client y servicios
├── components/       Componentes reutilizables
├── hooks/            Custom hooks
├── locales/          Strings e i18n
├── navigation/       Navegación
├── screens/          Pantallas
├── store/            Redux (auth state)
└── theme/            Colores, spacing, tipografía
```

## API

Base URL: `https://echo-serv.tbxnet.com`

- POST `/v1/mobile/auth` - Login
- GET `/v1/mobile/data` - Carruseles (requiere token)

El token se guarda en secure store y se inyecta automáticamente en las requests. Si el API devuelve 401, se hace logout automático.
