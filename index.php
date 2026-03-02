<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Animation SVG</title>
    <link rel="stylesheet" href="ressources/css/animations.css">
</head>
<body>

    <!-- Écran de chargement -->
    <div id="loader">
        <div class="logo-container">

            <!-- Ligne du haut : C foncé + "onseils" -->
            <div class="word-row" id="row-top">
                <img src="ressources/img/cc_foncé.svg" alt="C foncé" id="c-left">
                <div class="text-mask">
                    <span class="word-text" id="text-top">onseils</span>
                </div>
            </div>

            <!-- Ligne du bas : C clair + "oordination" -->
            <div class="word-row" id="row-bottom">
                <img src="ressources/img/c_clair.svg" alt="C clair" id="c-right">
                <div class="text-mask">
                    <span class="word-text" id="text-bottom">oordination</span>
                </div>
            </div>

        </div>
    </div>

    <!-- Contenu principal -->
    <main id="main-content">
        <h1>Bienvenue</h1>
        <p>Contenu de la page chargé avec succès.</p>
    </main>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <script src="ressources/js/animations.js"></script>
</body>
</html>