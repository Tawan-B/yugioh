const mongoose = require('mongoose');
const Card = require('./src/models/card-model');
require('dotenv').config();

const initialCards = [
  {
    name: "Dark Magician",
    type: "Monster",
    atk: 2500,
    def: 2100,
    imageUrl: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2238b752-2da3-42e8-b1f2-6d1c0e900499/d9v3znp-4e9db436-73fc-4e1d-a0e8-2aa5f1af572a.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8yMjM4Yjc1Mi0yZGEzLTQyZTgtYjFmMi02ZDFjMGU5MDA0OTkvZDl2M3pucC00ZTlkYjQzNi03M2ZjLTRlMWQtYTBlOC0yYWE1ZjFhZjU3MmEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.iZDnvGbj-TJntFEY0A6FjSzHdXVMLgLPpIib58grHv8",
    price: 250
  },
  {
    name: "Blue-Eyes White Dragon",
    type: "Monster",
    atk: 3000,
    def: 2500,
    imageUrl: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/03b5a34c-d066-4223-ae94-21c906adb0bc/db48lo4-bef03de1-6bc2-497d-918a-3d795fedbcf7.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8wM2I1YTM0Yy1kMDY2LTQyMjMtYWU5NC0yMWM5MDZhZGIwYmMvZGI0OGxvNC1iZWYwM2RlMS02YmMyLTQ5N2QtOTE4YS0zZDc5NWZlZGJjZjcuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.Z8BadMwZTxtuJZ0zgd_RaSpMQZKpmzEP0E8X6G6wB9I",
    price: 300
  },
  {
    name: "Pot of Greed",
    type: "Spell",
    description: "Draw 2 cards from your Deck.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp8bpW8g7UuveB4Cn1_NiyLrATVGnPxaN9H1sz5FzVTWUup1sUwH6M8x8v&s=10",
    price: 150
  },
  {
    name: "Mirror Force",
    type: "Trap",
    description: "When an opponent's monster attacks, redirect the attack to all Attack Position monsters your opponent controls.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgmm64kPviW2MEUSQIXI3hoOgbs7svLODg82xi6PehIg&s=10",
    price: 180
  },
  {
    name: "Kuriboh",
    type: "Monster",
    atk: 300,
    def: 200,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbzSLQM0Xb6SEk-Ei3Oeq-77kjyKkyVv3HB3NNV0Q2gxpKE7D8s9qaris&s=10",
    price: 50
  },
  {
    name: "Black Hole",
    type: "Spell",
    description: "Destroy all monsters on the field.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdvfHLTfyDqR-q_WgQ3EPdJFVhpM_exjcgN0qYc3MNBNGxsCLrISUFlwxu&s=10",
    price: 120
  },
  {
    name: "Magic Cylinder",
    type: "Trap",
    description: "A Magic Cylinder used by magicians! Absorb a monster's attack and bounce it back to the opponent! It is also possible to redirect substances!",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSggBJmBLIUmg-kSJY1xHGeNap9Tcai_93N1jjtAegg8B0aYN0tUGF5cXpO&s=10",
    price: 140
  },
  {
    name: "Summoned Skull",
    type: "Monster",
    atk: 2500,
    def: 1200,
    imageUrl: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2238b752-2da3-42e8-b1f2-6d1c0e900499/d9vb36w-fc8795cc-c672-4e5c-a4a8-9d2aa63da1f3.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi8yMjM4Yjc1Mi0yZGEzLTQyZTgtYjFmMi02ZDFjMGU5MDA0OTkvZDl2YjM2dy1mYzg3OTVjYy1jNjcyLTRlNWMtYTRhOC05ZDJhYTYzZGExZjMucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.AynUdwfvE8IvCnvBDpCVV9XyBFmF39suPILwMG6pwqU",
    price: 200
  },

  {
    name: "Slifer The Sky Dragon",
    type: "Monster",
    atk: 0,
    def: 0,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBRYYmG6b90KHCm_5ubcUZU9GUPZjXLKP5Q9L5tTguPQ&s=10",
    price: 900
  },

  {
    name: "The Winged Dragon of Ra",
    type: "Monster",
    atk: 0,
    def: 0,
    imageUrl: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/7f466c0e-76f6-4744-bc97-bcd1d7db271d/dcs5s2r-03a801eb-b6b0-4e79-8e1e-1320006dff22.jpg/v1/fit/w_500,h_715,q_70,strp/yugioh_the_winged_dragon_of_ra__317_ep060__by_yugioh1733_dcs5s2r-375w-2x.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzE1IiwicGF0aCI6Ii9mLzdmNDY2YzBlLTc2ZjYtNDc0NC1iYzk3LWJjZDFkN2RiMjcxZC9kY3M1czJyLTAzYTgwMWViLWI2YjAtNGU3OS04ZTFlLTEzMjAwMDZkZmYyMi5qcGciLCJ3aWR0aCI6Ijw9NTAwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.unj4HbvgoQDhQpbypZV7TdooMUla8t-sT5culG1NoJU",
    price: 900
  },

  {
    name: "Obelisk the Tormentor",
    type: "Monster",
    atk: 4000,
    def: 4000,
    imageUrl: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/7f466c0e-76f6-4744-bc97-bcd1d7db271d/dcs5s8o-240bb912-d5bd-45ef-8d06-53851de53a96.jpg/v1/fit/w_500,h_715,q_70,strp/yugioh_obelisk_the_tormentor__272_ep052__by_yugioh1733_dcs5s8o-375w-2x.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzE1IiwicGF0aCI6Ii9mLzdmNDY2YzBlLTc2ZjYtNDc0NC1iYzk3LWJjZDFkN2RiMjcxZC9kY3M1czhvLTI0MGJiOTEyLWQ1YmQtNDVlZi04ZDA2LTUzODUxZGU1M2E5Ni5qcGciLCJ3aWR0aCI6Ijw9NTAwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.nTHgG95r7h3v2GJuH7rEH-vaknPsGgT6RQMMay6eha0",
    price: 900
  }


];

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/yugioh_db';

async function seedDatabase() {
  try {
    
    await mongoose.connect(MONGO_URI);
    console.log('🔌 Conectado ao MongoDB para rodar o script...');

    await Card.deleteMany({});
    console.log('🧹 Coleção antiga de cartas limpa.');

    await Card.insertMany(initialCards);
    console.log('🃏 Cartas clássicas inseridas com sucesso!');

    mongoose.connection.close();
    console.log('🚪 Conexão encerrada.');
  } catch (error) {
    console.error('❌ Erro ao popular o banco de dados:', error);
    process.exit(1);
  }
}

seedDatabase();