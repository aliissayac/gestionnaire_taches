# Gestionnaire de taches

Application de gestion de taches composee de deux projets:

- `task-manager-api`: API Laravel exposant les ressources tasks et members.
- `task-manager-ui`: interface Next.js consommant l'API.

## Prerequis

- PHP 8.3+
- Composer
- Node.js
- npm

## Installation API

```bash
cd task-manager-api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

L'API demarre par defaut sur `http://localhost:8000`.

## Installation UI

```bash
cd task-manager-ui
npm install
cp .env.example .env.local
npm run dev
```

L'interface demarre par defaut sur `http://localhost:3000`.

## Publication

Les dependances, fichiers d'environnement, builds locaux, bases SQLite et logs sont exclus du depot via `.gitignore`.
