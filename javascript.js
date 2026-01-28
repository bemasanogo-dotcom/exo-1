Algorithme AnalysePhrase

Variables
    caractere : caractère
    longueur : entier ← 0
    mots : entier ← 1
    voyelles : entier ← 0

Début

    Lire caractere

    Tant que caractere ≠ '.' faire

        longueur ← longueur + 1

        Si caractere = ' ' alors
            mots ← mots + 1
        FinSi

        Si caractere = 'a' ou caractere = 'e' ou caractere = 'i'
           ou caractere = 'o' ou caractere = 'u' ou caractere = 'y' alors
            voyelles ← voyelles + 1
        FinSi

        Lire caractere

    FinTantQue

    Afficher "Longueur de la phrase : ", longueur
    Afficher "Nombre de mots : ", mots
    Afficher "Nombre de voyelles : ", voyelles

Fin
