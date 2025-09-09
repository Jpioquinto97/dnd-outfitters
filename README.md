# ⚔️ D&D Outfitters

An immersive **Dungeons & Dragons themed outfitter shop** built with **Vite + React + TypeScript + TailwindCSS**.  
This project demonstrates **modern front-end development** with clean code, modular structure, and fantasy-inspired UI.  

---

## ✨ Features
- 🖤 **Black immersive background** with parchment-inspired styling  
- 🎲 **Spinning glowing D20 dice** above the shop title (SVG + CSS animation)  
- ⚔️ Expanded **character filters** (All, Fighter, Wizard, Rogue, Paladin, Cleric, Ranger, Bard)  
- 🛡️ Expanded **inventory** (12+ items: weapons, armor, magical items, consumables)  
- 🧺 **Cart drawer** that updates totals in real-time  
- 📱 **Responsive design** (mobile → stacked cards, desktop → grid layout)  

---

## 📂 Project Structure
```
dnd-outfitters-vite-final/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── /src
│   ├── main.tsx          # React entry point
│   ├── App.tsx           # Main app layout
│   ├── index.css         # TailwindCSS styles
│   ├── /data
│   │   └── items.ts      # Item list (12+ D&D gear items)
│   └── /components
│       ├── ProductCard.tsx     # Displays item card
│       ├── CartDrawer.tsx      # Cart summary and total
│       └── CharacterFilter.tsx # Character class filter buttons
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Dev Server
```bash
npm run dev
```
Visit **http://localhost:5173** to see the live shop.  

### 3. Build for Production
```bash
npm run build
```
Outputs to the `/dist` folder.  

---

## 🧙 Example Items
- Longsword (Common) – Fighter, Rogue  
- Wizard Staff (Rare) – Wizard  
- Plate Armor (Legendary) – Fighter  
- Cloak of Invisibility (Legendary) – Rogue, Wizard  
- Ring of Protection (Rare) – All Classes  

---

## 🎯 Purpose
This project was created as part of a **Front-End Web Development course**, showcasing:  
- **Modular React components**  
- **TailwindCSS design**  
- **Dynamic state management** with React hooks  
- **Immersive UI/UX design** inspired by tabletop fantasy  
