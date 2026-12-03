# Réponses Séance 3 – Boucle d'événements et promesses

## Atelier 1 – Prévoir l'ordre d'affichage

### Tableau des 6 codes

| N° | Ma prévision | Résultat réel | Explication |
|----|--------------|---------------|-------------|
| 1 | A, D, C, B | A, D, C, B | Code synchrone (A, D), puis promesse (C), puis minuteur (B). setTimeout(0) passe dans la task queue et s'exécute après les microtasks. |
| 2 | 1, 3, 2 | 1, 3, 2 | Code synchrone (1, 3), puis minuteur (2). setTimeout(0) s'exécute après la fin du code synchrone. |
| 3 | début, fin, then 1, then 2 | début, fin, then 1, then 2 | Code synchrone (début, fin), puis promesses chaînées (then 1, then 2). Les then s'exécutent après le code synchrone. |
| 4 | avant, f1, après, f2 | avant, f1, après, f2 | Code synchrone (avant), appel de f synchrone (f1), suite du code synchrone (après), puis await (f2). await suspend f mais pas le code appelant. |
| 5 | X, Y, Z | X, Y, Z | Tout est synchrone : X, appel de f (Y), puis Z. Pas d'await dans f, donc pas de suspension. |
| 6 | go, fini, await, timeout 0, timeout 100 | go, fini, await, timeout 0, timeout 100 | Code synchrone (go, fini), puis microtask (await), puis macrotasks (timeout 0, timeout 100). Les microtasks ont priorité sur les macrotasks. |

### Atelier 1, étape 3 – Code bloquant

1. **Au bout de combien de temps le message s'affiche ?**
   Le message s'affiche après environ 3000 ms (3 secondes), pas 500 ms.

2. **Pourquoi pas 500 ms ?**
   Parce que la boucle d'événements est bloquée par la boucle while qui occupe la pile d'appels pendant 3 secondes. Le setTimeout prévu à 500 ms ne peut pas s'exécuter tant que la pile n'est pas vide.

3. **Ce qui se passerait dans une page web pendant les 3 secondes :**
   L'interface serait totalement figée : aucun clic ne répondrait, aucune animation ne bougerait, aucun événement ne serait traité. L'utilisateur ne pourrait rien faire.

## Atelier 3 – Appeler le serveur

### Tableau des 4 adresses en erreur

| Adresse | Type d'erreur | Message affiché |
|---------|---------------|-----------------|
| /api/plats/ZZZ | HTTP (404) | ErreurHttp : Plat ZZZ introuvable |
| /api/erreur | HTTP (500) | ErreurHttp : Erreur interne du serveur |
| /api/pas-du-json | JSON (SyntaxError) | SyntaxError : Réponse illisible du serveur |
| http://localhost:3999/api/plats | Réseau (TypeError) | TypeError : Impossible de joindre le serveur |

### Étape 4 – Commande invalide

Statut pour la commande invalide (plat P04) : **400**

## Quiz (facultatif)

1. **Qu'est-ce que la boucle d'événements ?**
   Un mécanisme qui gère l'exécution du code JavaScript en traitant la pile d'appels, les microtâches et les tâches.

2. **Quelle est la règle pratique pour l'ordre d'exécution ?**
   Code synchrone d'abord, puis promesses (then, après await), puis minuteurs.

3. **Qu'est-ce qu'une promesse ?**
   Un objet qui représente une valeur future, qui peut être tenue (resolve) ou rompue (reject).

4. **Comment créer une promesse ?**
   Avec `new Promise((resolve, reject) => { ... })`.

5. **Qu'est-ce qu'une fonction async ?**
   Une fonction qui renvoie toujours une promesse et peut utiliser await.

6. **Que fait await ?**
   Il suspend l'exécution de la fonction async jusqu'à ce que la promesse soit tenue ou rompue.

7. **Comment attraper une erreur dans une fonction async ?**
   Avec try/catch, ou avec .catch() sur la promesse.

8. **Comment vérifier que fetch a réussi ?**
   Vérifier que `reponse.ok` est true, sinon lancer une erreur avec le statut.
