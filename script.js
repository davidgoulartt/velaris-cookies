const produtos = [
  { nome: "Cookie Chocolate", preco: 12, img: "https://i.imgur.com/8QfQYQb.jpg" },
  { nome: "Cookie Nutella", preco: 14, img: "https://i.imgur.com/5KJ5yGv.jpg" },
  { nome: "Cookie Oreo", preco: 13, img: "https://i.imgur.com/ZbY5JQh.jpg" },
  { nome: "Cookie Ninho", preco: 13, img: "https://i.imgur.com/5XyEJXQ.jpg" },
  { nome: "Cookie Doce de Leite", preco: 14, img: "https://i.imgur.com/FtQYJ5n.jpg" },
  { nome: "Cookie Brigadeiro", preco: 12, img: "https://i.imgur.com/w1k9kFz.jpg" },
  { nome: "Cookie Meio Amargo", preco: 13, img: "https://i.imgur.com/9Zx1FzM.jpg" },
  { nome: "Cookie Caramelo", preco: 14, img: "https://i.imgur.com/x4r1YJQ.jpg" },
  { nome: "Cookie Amendoim", preco: 12, img: "https://i.imgur.com/F4ZkYhY.jpg" },
  { nome: "Cookie Brownie", preco: 15, img: "https://i.imgur.com/9kY5xFh.jpg" },
  { nome: "Cookie Churros", preco: 14, img: "https://i.imgur.com/3sF4JYQ.jpg" },
  { nome: "Cookie Café", preco: 13, img: "https://i.imgur.com/AkYFJ5H.jpg" },
  { nome: "Cookie Coco", preco: 12, img: "https://i.imgur.com/8XfYJ5H.jpg" },
  { nome: "Cookie Limão", preco: 12, img: "https://i.imgur.com/yFJ5QkF.jpg" },
  { nome: "Cookie Morango", preco: 13, img: "https://i.imgur.com/JF5xYQH.jpg" }
];

const grid = document.getElementById("produtosGrid");

produtos.forEach(p => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${p.img}" alt="${p.nome}">
    <h3>${p.nome}</h3>
    <p class="price">R$ ${p.preco.toFixed(2)}</p>
  `;
  grid.appendChild(card);
});
