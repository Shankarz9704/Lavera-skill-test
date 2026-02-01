# Laravel Skills Test Solution

## Overview
This solution implements a Product Inventory system using Laravel, Bootstrap, and Ajax. Data is stored in a JSON file (`storage/app/products.json`).

## Features
- **Add Product:** Name, Quantity, Price.
- **List Products:** Sortable table by datetime.
- **Calculations:** Total Value per item, Sum Total for all items.
- **Edit Product:** Modal-based editing (Extra Credit).
- **Persistence:** JSON file storage.

## Requirements
- PHP >= 8.2
- Composer
- NPM (optional, for asset changes)

## Installation & Running

1. **Install Dependencies**
   ```bash
   composer install
   ```

2. **Setup Environment**
   ```bash
   copy .env.example .env
   php artisan key:generate
   ```

3. **Run Application**
   ```bash
   php artisan serve
   ```

4. **Access**
   Open http://127.0.0.1:8000

## Architecture
- **Controller:** `App\Http\Controllers\ProductController`
- **Route:** `routes/web.php`
- **View:** `resources/views/products/index.blade.php`
- **JS:** `public/js/app.js`
