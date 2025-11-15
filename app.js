// Exemple de mauvais code volontaire pour tester SonarQube

// Variable globale inutile
var globalCounter = 0;

// Fonction mal écrite (code smell)
function addNumbers(a, b) {
    console.log("Calcul en cours...");
    return a + b;
}

// Fonction dupliquée (duplicate code)
function addValues(x, y) {
    console.log("Calcul en cours...");
    return x + y;
}

// Fonction vulnérable (injection)
function insecureEval(userInput) {
    // Ceci est volontairement dangereux ! SonarQube doit le détecter.
    eval(userInput);
}

// Fonction jamais utilisée
function unusedFunction() {
    return "Je ne suis jamais utilisée !";
}

// Boucle infinie potentielle
function riskyLoop() {
    for (var i = 0; i < 10; i--) {  // ici i-- va créer un loop infini
        console.log(i);
    }
}

// Mauvaise gestion d’erreurs
function riskyDivision(a, b) {
    try {
        return a / b;
    } catch (e) {
        console.log("Erreur sans détails !");
    }
}

// Fonction principale
function main() {
    globalCounter++;
    console.log("Somme =", addNumbers(2, 3));
    console.log("Somme =", addValues(5, 7));

    // Appel dangereux
    insecureEval("console.log('Exécution via eval !')");
}

main();
