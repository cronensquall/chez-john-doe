// Séance 2 – Atelier 3 : Map et Set.
//   node seance-2/structures.js

import { plats, commandes } from "../donnees/menu.js";
import { verifier, bilan } from "../outils/verifier.js";

// ---------- Étape 1 : Map ----------

// 1. Une Map id → plat
function indexerParId(liste) {
  return new Map(liste.map((p) => [p.id, p]));
}

// 2. Une Map nom du client → nombre de commandes
function commandesParClient(liste) {
  const result = new Map();
  for (const commande of liste) {
    const nom = commande.client;
    const actuel = result.get(nom) ?? 0;
    result.set(nom, actuel + 1);
  }
  return result;
}

// 3. Une NOUVELLE Map où le stock du plat a diminué ; erreur "Stock insuffisant" si négatif
function retirerDuStock(stock, platId, quantite) {
  const nouveauStock = new Map(stock);
  const actuel = nouveauStock.get(platId) ?? 0;
  const nouveau = actuel - quantite;
  if (nouveau < 0) {
    throw new Error("Stock insuffisant");
  }
  nouveauStock.set(platId, nouveau);
  return nouveauStock;
}

// ---------- Étape 2 : Set ----------

// 4. Le Set des noms de clients
function clientsUniques(liste) {
  return new Set(liste.map((c) => c.client));
}

// 5. Le Set des platId commandés au moins une fois
function platsCommandes(liste) {
  const platIds = [];
  for (const commande of liste) {
    for (const ligne of commande.lignes) {
      platIds.push(ligne.platId);
    }
  }
  return new Set(platIds);
}

// 6. Les NOMS des plats qui ne sont dans aucune commande
function platsJamaisCommandes(carte, liste) {
  const commandes = platsCommandes(liste);
  return carte
    .filter((plat) => !commandes.has(plat.id))
    .map((plat) => plat.nom);
}

// ---------- Vérifications : ne pas modifier ----------
const essayer = (fn) => {
  try {
    return fn();
  } catch (e) {
    return `Erreur : ${e.message}`;
  }
};
console.log("\nÉtape 1");
const index = essayer(() => indexerParId(plats));
verifier("1. indexerParId est une Map", index instanceof Map, true);
verifier("1. index.get('P03')", index?.get?.("P03")?.nom, "Kedjenou de poulet");
verifier("1. 12 plats indexés", index?.size, 12);
const parClient = essayer(() => commandesParClient(commandes));
verifier("2. commandesParClient", parClient instanceof Map ? Object.fromEntries(parClient) : parClient, { Koffi: 2, Mariam: 2, Aya: 1, Ibrahim: 1 });
const stock = new Map([["P01", 5], ["B01", 2]]);
const nouveauStock = essayer(() => retirerDuStock(stock, "P01", 3));
verifier("3. retirerDuStock : il reste 2 Garba", nouveauStock?.get?.("P01"), 2);
verifier("3. le stock d'origine n'a pas changé", stock.get("P01"), 5);
verifier("3. stock insuffisant", essayer(() => retirerDuStock(stock, "B01", 3)), "Erreur : Stock insuffisant");
console.log("\nÉtape 2");
const clients = essayer(() => clientsUniques(commandes));
verifier("4. clientsUniques est un Set", clients instanceof Set, true);
verifier("4. 4 clients différents", clients?.size, 4);
verifier("5. platsCommandes : 11 plats différents", essayer(() => platsCommandes(commandes))?.size, 11);
verifier("6. platsJamaisCommandes", essayer(() => platsJamaisCommandes(plats, commandes)), ["Foutou sauce graine"]);
bilan();

// ---------- Étape 3 : choisir la bonne structure ----------
/*
a) Afficher la carte dans l'ordre, triée par prix : tableau (ordre et parcours)
b) Retrouver le prix d'un plat à partir de son id, des centaines de fois par seconde : Map (get direct par identifiant)
c) Mémoriser les numéros de commande déjà envoyés pour ne jamais en envoyer une deux fois : Set (unicité et has rapide)
d) Décrire les réglages de l'application (devise, frais de livraison, téléphone) : objet (propriétés connues, lecture claire)
e) Compter le nombre de ventes de chaque plat sur le mois : Map (compteur par clé)
f) La liste des étapes d'une livraison, dans l'ordre : tableau (l'ordre compte)
*/
