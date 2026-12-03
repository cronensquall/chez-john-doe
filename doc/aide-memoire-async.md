# Aide-mémoire – Async/await et la boucle d'événements

## La boucle d'événements (Event Loop)

```
┌─────────────────────────────────────────────────────────┐
│                    Pile d'appels (Call Stack)           │
│  ┌─────────────────────────────────────────────────┐   │
│  │  log("A")                                        │   │
│  │  setTimeout(...)                                 │   │
│  │  Promise.resolve().then(...)                    │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                Environnement JavaScript                 │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Variables, fonctions, objets...                │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                      Microtâches                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  then(), await                                   │   │
│  │  (priorité sur les tâches)                       │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                         Tâches                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │  setTimeout, setInterval, I/O                  │   │
│  │  (s'exécutent après les microtâches)           │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## Règle pratique pour l'ordre d'exécution

1. **Code synchrone** : tout ce qui n'est pas asynchrone s'exécute d'abord
2. **Promesses** : `then()` et ce qui suit `await` (microtâches)
3. **Minuteurs** : `setTimeout`, `setInterval` (tâches)

## Exemple d'ordre d'affichage

```javascript
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

**Résultat** : A, D, C, B

**Explication** :
- A et D sont synchrones → premiers
- C est dans une promesse (microtask) → ensuite
- B est dans setTimeout (task) → dernier

## Créer une promesse

```javascript
const promesse = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Succès"), 1000);
});
```

## async / await

```javascript
async function maFonction() {
  try {
    const resultat = await promesse;
    console.log(resultat);
  } catch (erreur) {
    console.log(erreur);
  }
}
```

## Fetch avec vérification

```javascript
async function obtenirJSON(url) {
  const reponse = await fetch(url);
  if (!reponse.ok) {
    throw new Error(`Erreur HTTP ${reponse.status}`);
  }
  return reponse.json();
}
```
