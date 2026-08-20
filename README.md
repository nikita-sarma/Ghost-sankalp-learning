# Sankalp Learning - Ghost Theme

A custom Ghost theme built for Sankalp Learning.

## 🚀 Getting Started

### Prerequisites
- A running instance of [Ghost](https://ghost.org/) (Local or Production)

### Installation
1. Download or zip the contents of this repository.
2. In your Ghost Admin panel, navigate to **Settings > Design > Change Theme**.
3. Click **Upload theme** and select the `.zip` file.
4. Click **Activate** to start using the theme!

## 🛠️ Local Development

If you want to modify and develop this theme locally:

1. Clone this repository directly into your Ghost local installation's `content/themes/` directory:
   ```bash
   cd path/to/your/ghost-installation/content/themes/
   git clone https://github.com/nikita-sarma/Ghost-sankalp-learning.git sankalp-clone
   ```
2. Restart your Ghost server:
   ```bash
   ghost restart
   ```
3. Activate the theme from your local Ghost Admin panel (usually `http://localhost:2368/ghost`).

## 📁 Key Project Structure
- `index.hbs` - The main homepage template.
- `post.hbs` - The template for individual blog posts.
- `page.hbs` - The default template for static pages.
- `assets/` - Contains all CSS, JavaScript, and Images (like icons).
- `partials/` - Reusable components like the site header, footer, and navigation.

## 📝 License
This project is for Sankalp Learning.
