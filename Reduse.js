const playerData = [
  { id: 1, playerName: "Arif Hossain", score: 89 },
  { id: 2, playerName: "Nusrat Jahan", score: 72 },
  { id: 3, playerName: "Rahim Uddin", score: 95 },
  { id: 4, playerName: "Tania Akter", score: 68 },
  { id: 5, playerName: "Hasan Mahmud", score: 81 },
  { id: 6, playerName: "Farhana Sultana", score: 92 },
  { id: 7, playerName: "Jamal Hossain", score: 77 },
  { id: 8, playerName: "Rafi Khan", score: 88 },
  { id: 9, playerName: "Samira Rahman", score: 99 },
  { id: 10, playerName: "Imran Kabir", score: 65 },
  { id: 11, playerName: "Sadia Islam", score: 84 },
  { id: 12, playerName: "Sakib Hasan", score: 91 },
  { id: 13, playerName: "Meherun Nahar", score: 76 },
  { id: 14, playerName: "Aminul Hoque", score: 83 },
  { id: 15, playerName: "Rubel Ahmed", score: 70 },
  { id: 16, playerName: "Lamia Chowdhury", score: 93 },
  { id: 17, playerName: "Tarek Rahman", score: 79 },
  { id: 18, playerName: "Nabila Ferdous", score: 97 },
  { id: 19, playerName: "Rasel Miah", score: 74 },
  { id: 20, playerName: "Shanta Akter", score: 90 },
];

const cardItems = [
  { id: 1, name: "Graphic Design Card", price: 15.99, quantity: 10 },
  { id: 2, name: "Web Development Card", price: 22.49, quantity: 8 },
  { id: 3, name: "UI/UX Design Card", price: 19.99, quantity: 12 },
  { id: 4, name: "Photography Card", price: 25.0, quantity: 5 },
  { id: 5, name: "Video Editing Card", price: 18.75, quantity: 9 },
];

const totalPrice = cardItems.reduce((total, iteam) => {
  return total + iteam.price * iteam.quantity;
}, 0);

const bestPlayer = playerData.reduce((bestone,player)=>{
if(player.score>bestone.score){
    return player
}
return bestone
}, playerData[0])
console.log(bestPlayer)