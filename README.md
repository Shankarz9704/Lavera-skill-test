# 📦 Laravel Product Inventory System

> **Efficiency meets Simplicity.** A robust, lightweight inventory management solution built with **Laravel 11**, designed to handle product tracking with zero database overhead.

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)

---

## 🌟 Features

*   **⚡ Zero-Latency UI:** Add and edit products instantly using Ajax—no page reloads required.
*   **📂 JSON persistence:** Data is safely stored in a structured JSON file, eliminating the need for a complex database setup.
*   **📊 Smart Calculations:** Automatically computes *Total Value* per item and a dynamic *Sum Total* for your entire inventory.
*   **✨ Seamless Editing:** Includes a modal-based edit workflow to update stock or prices on the fly.
*   **🚀 One-Click Start:** Comes with a custom `run_app.bat` script for instant deployment on Windows.

---

## 🛠️ Installation & Setup

Follow these simple steps to get up and running in seconds.

### Prerequisites
*   PHP >= 8.2
*   Composer

### Step 1: Clone & Install
```bash
git clone https://github.com/ShashankChinthirla/Laravel-Follow-up-Skills-Test.git
cd Laravel-Follow-up-Skills-Test
composer install
```

### Step 2: Configure Environment
```bash
copy .env.example .env
php artisan key:generate
```

---

## 🚀 How to Run

We've made it effortless. **Just double-click the `run_app.bat` file** included in the root directory!

*Or manually via terminal:*
```bash
php artisan serve
```
Visit **[http://127.0.0.1:8000](http://127.0.0.1:8000)** to see it in action.

---

## 📂 Project Structure

*   **`app/Http/Controllers/ProductController.php`**: The brain of the operation. Handles logic for storing, updating, and retrieving JSON data.
*   **`storage/app/products.json`**: The vault. Your data lives here, safe and sound.
*   **`resources/views/products/index.blade.php`**: The beautiful frontend interface styled with Bootstrap 5.
*   **`public/js/app.js`**: Pure, vanilla JavaScript handling all the asynchronous magic.

---

## 📝 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

---

<p align="center">
  <i>Created with ❤️ for the Laravel Skills Test.</i>
</p>
