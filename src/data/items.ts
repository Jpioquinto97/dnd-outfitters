export type Rarity = "common" | "rare" | "legendary" | "uncommon";

export interface Item {
  id: string;
  name: string;
  price: number;
  rarity: Rarity;
  classes: string[];
  inStock: boolean;
}

export const items: Item[] = [
  { id: "sword", name: "Longsword", price: 50, rarity: "common", classes: ["Fighter","Rogue"], inStock: true },
  { id: "staff", name: "Wizard Staff", price: 120, rarity: "rare", classes: ["Wizard"], inStock: true },
  { id: "armor", name: "Plate Armor", price: 500, rarity: "legendary", classes: ["Fighter"], inStock: false },
  { id: "potion", name: "Potion of Healing", price: 25, rarity: "common", classes: ["Fighter","Wizard","Rogue"], inStock: true },
  { id: "cloak", name: "Cloak of Invisibility", price: 1000, rarity: "legendary", classes: ["Rogue","Wizard"], inStock: true },
  { id: "axe", name: "Great Axe", price: 300, rarity: "rare", classes: ["Fighter"], inStock: true },
  { id: "dagger", name: "Dagger of Venom", price: 200, rarity: "rare", classes: ["Rogue"], inStock: true },
  { id: "bow", name: "Bow of the Hunt", price: 250, rarity: "rare", classes: ["Ranger"], inStock: true },
  { id: "shield", name: "Shield of Faith", price: 150, rarity: "uncommon", classes: ["Paladin","Cleric"], inStock: true },
  { id: "boots", name: "Boots of Elvenkind", price: 400, rarity: "rare", classes: ["Ranger","Rogue"], inStock: true },
  { id: "helm", name: "Helm of Telepathy", price: 800, rarity: "legendary", classes: ["Wizard"], inStock: true },
  { id: "ring", name: "Ring of Protection", price: 600, rarity: "rare", classes: ["Fighter","Wizard","Rogue","Cleric","Paladin"], inStock: true }
];
