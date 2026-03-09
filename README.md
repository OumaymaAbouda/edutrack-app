# 🎓 EduTrack — Système de Gestion d'Étudiants

> Mini-projet 3-Tiers containerisé avec Docker & Git Flow

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                  edutrack-net (bridge)               │
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │   FRONTEND   │  │   BACKEND    │  │    DB     │ │
│  │  nginx:alpine│→ │  node:alpine │→ │ postgres  │ │
│  │   Port: 80   │  │  Port: 3001  │  │  :5432    │ │
│  └──────────────┘  └──────────────┘  └───────────┘ │
│         Tier 1           Tier 2          Tier 3     │
└─────────────────────────────────────────────────────┘
```

## 📁 Structure du Projet

```
student-app/
├── frontend/
│   ├── index.html        # Page principale (liste + CRUD)
│   ├── stats.html        # Page statistiques (dashboard)
│   ├── nginx.conf        # Config reverse proxy
│   └── Dockerfile        # nginx:1.25-alpine, non-root
├── backend/
│   ├── server.js         # API REST Express.js
│   ├── package.json
│   └── Dockerfile        # node:20-alpine, multi-stage, non-root
├── db/
│   └── init.sql          # Schéma + données d'exemple
├── docker-compose.yml    # Orchestration 3-tiers
├── .env.example          # Variables d'environnement
└── README.md
```

## 🚀 Démarrage rapide

```bash
# 1. Cloner et configurer
git clone <your-repo>
cd student-app
cp .env.example .env

# 2. Lancer avec Docker Compose
docker compose up --build -d

# 3. Ouvrir dans le navigateur
open http://localhost
```

## 🔌 API Endpoints

| Méthode | Route              | Description              |
|---------|--------------------|--------------------------|
| GET     | /api/students      | Lister tous les étudiants|
| POST    | /api/students      | Ajouter un étudiant      |
| DELETE  | /api/students/:id  | Supprimer un étudiant    |
| GET     | /api/stats         | Statistiques globales    |
| GET     | /api/health        | Health check             |

### Exemple POST /api/students
```json
{
  "name": "Marie Dupont",
  "email": "marie@univ.fr",
  "major": "Informatique",
  "year": 2,
  "gpa": 3.75
}
```

## 🌿 Git Flow

```
main           ──────────────────●────────── (production)
                                /
develop        ──────●────────●────────────── (integration)
                    /         \
feature/add-api ──●             \
feature/ui      ────────────────●
```

### Branches
- `main` — code de production stable
- `develop` — branche d'intégration
- `feature/*` — développement de fonctionnalités

### Convention de commits
```
feat(backend): add student statistics endpoint
fix(frontend): correct GPA bar width calculation
docs: update README with API documentation
chore: add Docker healthchecks
style(ui): improve stats page donut chart
```

## 🐳 Docker

### Images optimisées
| Service  | Base Image       | Taille cible |
|----------|-----------------|--------------|
| Frontend | nginx:1.25-alpine| ~25 MB       |
| Backend  | node:20-alpine   | ~80 MB       |
| Database | postgres:16-alpine| ~85 MB      |

### Sécurité
- ✅ Utilisateurs non-root dans tous les conteneurs
- ✅ Base de données non exposée à l'extérieur
- ✅ Variables sensibles via `.env`
- ✅ Health checks sur tous les services

## 📊 Fonctionnalités

- ✅ Ajouter un étudiant (nom, email, filière, année, GPA)
- ✅ Lister les étudiants avec recherche et filtres
- ✅ Supprimer un étudiant
- ✅ Statistiques (total, GPA moyen, répartition par filière/année)
- ✅ Dashboard analytique avec graphiques CSS/SVG
- ✅ Top 3 étudiants (podium)
- ✅ Interface responsive et animée

## 🛠️ Commandes utiles

```bash
# Arrêter les conteneurs
docker compose down

# Voir les logs
docker compose logs -f backend

# Réinitialiser la DB
docker compose down -v && docker compose up -d

# Vérifier la taille des images
docker images | grep edutrack
```
