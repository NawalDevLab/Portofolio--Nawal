# 🚀 Portfolio — Développeur Full-Stack

> Portfolio personnel moderne — Dark theme, neon violet, animations subtiles, bilingue FR/EN.


## ✨ Aperçu

Un portfolio minimaliste et élégant développé en **HTML / CSS / JavaScript pur**, sans framework, sans dépendances externes.

**Fonctionnalités :**
- 🌙 Dark theme avec accents néon violet
- 🌐 Bilingue FR / EN (toggle instantané)
- ✨ Particules animées en canvas
- ⌨️ Effet typewriter sur le titre
- 📜 Scroll reveal sur toutes les sections
- 🖱️ Curseur personnalisé
- 📱 Responsive (mobile, tablette, desktop)
- 📄 Bouton téléchargement CV

---

## 📁 Structure du projet

```
portfolio-developer/
│
├── index.html          # Structure principale
├── style.css           # Styles & animations
├── script.js           # Interactions & effets
├── images/
│   ├── photo.jpg       # Ma photo de profil
│   ├── cv.pdf          # Mon CV à télécharger
│   └── og-image.jpg    # Miniature réseaux sociaux (1200×630px)
└── README.md
```

---

## 🛠 Stack technique

| Technologie | Usage |
|-------------|-------|
| HTML5 | Structure sémantique |
| CSS3 | Styles, animations, variables |
| JavaScript Vanilla | Interactions, canvas, typewriter |
| Google Fonts | Syne + DM Mono |

---

## 🚀 Lancer le projet

Aucune installation requise. Ouvre simplement `index.html` dans ton navigateur :

```bash
# Option 1 — Ouvrir directement
double-clic sur index.html

# Option 2 — Avec VS Code Live Server
clic droit → Open with Live Server

# Option 3 — Avec Python
python -m http.server 3000
# puis ouvrir http://localhost:3000
```

---

## ✏️ Personnalisation

### 1. Mon identité
Dans `index.html`, remplace :
```html
<span class="name-line">Votre</span>
<span class="name-line accent">Nom</span>
```
```html
href="mailto:votre@email.com"
```
```html
href="https://wa.me/VOTRE_NUMERO"
```

### 2. Tes projets
Cherche les balises `<article class="project-card">` et modifie :
- Le titre `.project-title`
- La description `.project-desc`
- Les tags `.tag`
- Les liens `.project-link`

### 3. Tes skills
Modifie les `.skill-card` dans la section `#about`.

### 4. Couleur néon
Dans `style.css`, change la variable :
```css
--neon: #8c50ff;        /* couleur principale */
--neon-light: #b47fff;  /* version claire */
```

### 5. Réseaux sociaux
Remplace les `href="#"` des `.social-link` par tes vrais liens.

---

## 📦 Déploiement

```bash
# GitHub Pages
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/portfolio.git
git push -u origin main
# Activer GitHub Pages dans Settings → Pages → main branch
```

Compatible aussi avec **Netlify**, **Vercel**, **Hostinger** (drag & drop du dossier).

---

## 📬 Contact

- Email : votre@email.com
- LinkedIn : [linkedin.com/in/tonprofil](https://linkedin.com)
- GitHub : [github.com/NawalDevLab](https://github.com)
- WhatsApp : [wa.me/2120772313741](https://wa.me/)

---

## 📄 Licence

Projet personnel — libre d'utilisation et de modification.

---

