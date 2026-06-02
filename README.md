# 🐾 Clinique Vétérinaire

Projet: Module Web Services ESME Ingé 2D  
**Équipe :** Karl Juttin, Léonie Schmit, Améziane Haouanoh, Kenza Laaziri

Application web de gestion pour une clinique vétérinaire permettant de gérer les propriétaires, leurs animaux, les vétérinaires et les consultations médicales.

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Backend | Python 3 + Flask |
| ORM | SQLAlchemy |
| Base de données | PostgreSQL |
| Frontend | React + Vite |
| Conteneur | Docker + docker-compose |

## Lancement

### Prérequis

- [Docker](https://www.docker.com/) installé et démarré

### Démarrer l'application

```bash
docker-compose up --build
```

L'application est ensuite accessible sur **http://localhost:5173/**

> La première exécution peut prendre quelques minutes le temps de construire les images Docker.

### Arrêter l'application

```bash
docker-compose down ou Ctrl + C
```

## Fonctionnalités

- Gestion des **propriétaires** (ajout, liste, détail, suppression)
- Gestion des **animaux** (ajout, liste, détail, suppression)
- Gestion des **vétérinaires** (ajout, liste)
- Gestion des **consultations** (ajout, liste, historique par animal, suppression)
- Règles métier : un animal ne peut pas être supprimé s'il a des consultations, un propriétaire ne peut pas être supprimé s'il a des animaux, un vétérinaire ne peut pas être supprimé s'il a des consultations.

## Structure du projet

```
clinique-veterinaire/
├── backend/
│   ├── app/
│   │   ├── models/        # Entités SQLAlchemy
│   │   ├── routes/        # Routes Flask
│   │   └── __init__.py
│   ├── config.py
│   ├── run.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   └── pages/         # Composants React
│   ├── index.html
│   └── Dockerfile
└── docker-compose.yml
```