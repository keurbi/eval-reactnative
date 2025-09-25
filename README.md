# Application Parcours Transport Exceptionnel

Application mobile (Expo / React Native) pour gérer hors‑ligne les obstacles rencontrés sur un convoi exceptionnel. Données stockées localement, possibilité de géolocaliser rapidement un obstacle et d'appeler des contacts prédéfinis.

## Fonctionnalités

- Liste locale des obstacles (AsyncStorage)
- Ajout & édition (titre, description, latitude, longitude ou récupération GPS)
- Suppression
- Liste fixe de contacts utiles (appel direct natif)
- Validation stricte : tous les champs doivent être remplis (avec contrôle des bornes géographiques)
- Fonctionne hors‑ligne

## Stack

- Expo SDK 51 / React Native 0.74
- TypeScript
- expo-location
- @react-native-async-storage/async-storage
- react-navigation (native stack)
- uuid

## Lancer le projet

Installation :
```
npm install
```

Démarrage (choix plateforme ensuite) :
```
npm run start
```

Mode web (optionnel) :
```
npm run web
```

## Structure

```
App.tsx                # Navigation racine
src/
	components/          # Composants UI (ObstacleItem, ContactCard, ...)
	screens/             # Obstacles, Ajout, Édition
	storage/             # Fonctions de persistance AsyncStorage
	constants/contacts.ts# Contacts fixes
	types.ts             # Types partagés
```

## Validation des champs

Tous les champs sont obligatoires :
- Titre (string non vide)
- Description (string non vide)
- Latitude (nombre -90..90)
- Longitude (nombre -180..180)

La récupération GPS remplit automatiquement latitude & longitude.

## Idées d'amélioration

- Filtrage / recherche
- Export / import JSON
- Carte (MapView) des obstacles
- Marquage "résolu" / statut

## Licence

Usage interne / éducatif.
