# Beacon Finance Tracker

## Tech Stack
- Laravel 12
- Inertia.js
- React
- Tailwind CSS
- MySQL8+

## Features
- Authentication (Laravel Breeze)
- Transaction CRUD (Income/Expense)
- Dashboard with Total Income, Total Expense, Net Balance
- Recent Transactions
- Pagination
- Form Request Validation

## Installation

```bash
PHP 8.3.16
node 18.8.0
npm 8.18.0
git clone <repository-url>
cd personal-finance-tracker
cp .env.example .env
composer install
npm install
php artisan key:generate
php artisan migrate --seed
npm run dev
php artisan serve
Login Email -- hr@codium.tech
Password -- beacon
```


## Default Categories
- Salary
- Rent
- Food
- Other

## Project Structure
- app/
- resources/js/
- routes/
- database/

## Assumptions
- Each user can only manage their own transactions.
- Dashboard shows all-time totals.

## Author
Beacon Trustee




