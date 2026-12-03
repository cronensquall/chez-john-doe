// Séance 3 – Travail autonome : afficher une commande avec ses plats.
//   node seance-3/entrainement.js

const API = "http://localhost:3000/api";

// Classe d'erreur HTTP qui garde le statut
class ErreurHttp extends Error {
  constructor(statut, message, details = []) {
    super(message);
    this.name = "ErreurHttp";
    this.statut = statut;
    this.details = details;
  }
}

// Message clair pour l'utilisateur
function messagePourUtilisateur(erreur) {
  if (erreur instanceof ErreurHttp) {
    if (erreur.statut === 404) {
      return "Commande introuvable";
    }
    if (erreur.statut >= 500) {
      return "Le service a un problème, réessayez plus tard";
    }
  }
  if (erreur instanceof SyntaxError) {
    return "Réponse illisible du serveur";
  }
  if (erreur instanceof TypeError) {
    return "Impossible de joindre le serveur";
  }
  return erreur.message;
}

// Obtenir du JSON avec vérification HTTP
async function obtenirJSON(url) {
  const reponse = await fetch(url);
  if (!reponse.ok) {
    let message = `Erreur HTTP ${reponse.status}`;
    let details = [];
    try {
      const donnees = await reponse.json();
      if (donnees.erreur) message = donnees.erreur;
      if (donnees.details) details = donnees.details;
    } catch {
      // ignore : pas de JSON
    }
    throw new ErreurHttp(reponse.status, message, details);
  }
  return reponse.json();
}

// Affiche une commande avec ses plats et le total
async function afficherCommande(id) {
  try {
    const commande = await obtenirJSON(`${API}/commandes/${id}`);
    console.log(`\n📋 Commande ${commande.id} pour ${commande.client}`);
    console.log(`   Statut : ${commande.statut}`);
    console.log("   Lignes :");

    let total = 0;
    for (const ligne of commande.lignes) {
      const plat = await obtenirJSON(`${API}/plats/${ligne.platId}`);
      const sousTotal = plat.prix * ligne.quantite;
      total += sousTotal;
      console.log(`   - ${plat.nom} (${ligne.quantite} × ${plat.prix} F) = ${sousTotal} F`);
    }

    console.log(`   TOTAL : ${total} F`);
  } catch (erreur) {
    console.log(`\n❌ ${messagePourUtilisateur(erreur)}`);
  }
}

// Tests
console.log("Test avec commande 102 :");
await afficherCommande(102);

console.log("\nTest avec commande 999 :");
await afficherCommande(999);
