import { collection, doc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

// Your games data
const games = [
  {
    id: '1',
    title: 'Pixel Warriors',
    year: 1985,
    genre: 'Action',
    description: 'A classic side-scrolling beat \'em up game where you fight through waves of enemies in a neon-lit cyberpunk city. Master various combat moves and unlock powerful abilities.',
    imageUrl: 'https://images.unsplash.com/photo-1635187834534-d1fa994fcabb?w=500&h=300&fit=crop'
  },
  {
    id: '2',
    title: 'Space Invaders Legacy',
    year: 1978,
    genre: 'Shooter',
    description: 'Defend Earth from waves of alien invaders in this iconic arcade shooter. Simple controls, addictive gameplay, and increasingly challenging levels.',
    imageUrl: 'https://images.unsplash.com/photo-1598520106758-2806d6bf9929?w=500&h=300&fit=crop'
  },
  {
    id: '3',
    title: 'Dungeon Quest',
    year: 1982,
    genre: 'RPG',
    description: 'Explore mysterious dungeons filled with treasures and dangers. Collect items, level up your character, and defeat powerful bosses.',
    imageUrl: 'https://images.unsplash.com/photo-1656532041986-45a5f7b1dc69?w=500&h=300&fit=crop'
  },
  {
    id: '4',
    title: 'Racing Thunder',
    year: 1988,
    genre: 'Racing',
    description: 'High-speed arcade racing through futuristic cities. Choose from various vehicles and compete in championship tournaments.',
    imageUrl: 'https://images.unsplash.com/photo-1626668893210-2344888cf8c8?w=500&h=300&fit=crop'
  },
  {
    id: '5',
    title: 'Puzzle Master',
    year: 1989,
    genre: 'Puzzle',
    description: 'Match colorful blocks and clear the board in this addictive puzzle game. Features multiple game modes and endless challenges.',
    imageUrl: 'https://images.unsplash.com/photo-1612385763901-68857dd4c43c?w=500&h=300&fit=crop'
  },
  {
    id: '6',
    title: 'Street Fighter Chronicles',
    year: 1991,
    genre: 'Fighting',
    description: 'One-on-one fighting action with a diverse roster of characters. Master special moves, combos, and battle your way to victory.',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&h=300&fit=crop'
  },
  {
    id: '7',
    title: 'Platformer Adventures',
    year: 1983,
    genre: 'Platform',
    description: 'Jump, run, and explore colorful worlds filled with secrets. Collect coins, power-ups, and rescue your friends.',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&h=300&fit=crop'
  },
  {
    id: '8',
    title: 'Metal Slug Legends',
    year: 1996,
    genre: 'Action',
    description: 'Run and gun through intense military missions. Featuring detailed pixel art, explosive action, and memorable boss battles.',
    imageUrl: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=500&h=300&fit=crop'
  },
  {
    id: '9',
    title: 'Castlevania Quest',
    year: 1986,
    genre: 'Adventure',
    description: 'Venture into Dracula\'s castle in this gothic action-adventure. Wield legendary weapons and face supernatural enemies.',
    imageUrl: 'https://images.unsplash.com/photo-1578377375762-57c7d80006a7?w=500&h=300&fit=crop'
  },
  {
    id: '10',
    title: 'Sonic Speed',
    year: 1991,
    genre: 'Platform',
    description: 'Blast through levels at supersonic speeds. Loop through loops, bounce on springs, and collect golden rings.',
    imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=300&fit=crop'
  },
  {
    id: '11',
    title: 'Final Fantasy Origins',
    year: 1987,
    genre: 'RPG',
    description: 'Epic turn-based RPG adventure with a rich story. Build your party, learn magic spells, and save the world from darkness.',
    imageUrl: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500&h=300&fit=crop'
  },
  {
    id: '12',
    title: 'Pac-Man Championship',
    year: 1980,
    genre: 'Arcade',
    description: 'Navigate mazes, eat pellets, and avoid ghosts in this timeless arcade classic. Features power-ups and bonus fruits.',
    imageUrl: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=500&h=300&fit=crop'
  }
];

export async function uploadGames() {
  try {
    const gamesCollection = collection(db, 'games');
    
    for (const game of games) {
      await setDoc(doc(gamesCollection, game.id), game);
      console.log(`Uploaded: ${game.title}`);
    }
    
    console.log('✅ All games uploaded successfully!');
  } catch (error) {
    console.error('Error uploading games:', error);
  }
}