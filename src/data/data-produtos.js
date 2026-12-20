import abacaxi from "../assets/img/1-abacachii.webp";
import chocolate from "../assets/img/2-choco.webp";
import cocadaPreta from "../assets/img/Cocada Preta Artesanal Xandão.png";
import limao from "../assets/img/4-limao.webp";
import maracujaChocolate from "../assets/img/5-maracuja-com-choco.webp";
import morango from "../assets/img/6-morango.webp";
import { CATEGORIAS } from "../config/catalogo";

export const produtos = [
  {
    id: 1,
    nome: "Abacaxi",
    categoria: CATEGORIAS[1],
    segmento: "Folhado artesanal",
    preco: 0,
    descricao: "Doce folhado com recheio de abacaxi.",
    ingredientes: "Ingredientes a confirmar.",
    conceito: "Sabor frutado em uma massa folhada artesanal.",
    imagem: abacaxi,
  },
  {
    id: 2,
    nome: "Chocolate",
    categoria: CATEGORIAS[1],
    segmento: "Folhado artesanal",
    preco: 0,
    descricao: "Doce folhado com recheio de chocolate.",
    ingredientes: "Ingredientes a confirmar.",
    conceito: "Uma opção intensa para quem prefere sabores clássicos.",
    imagem: chocolate,
  },
  {
    id: 3,
    nome: "Cocada Preta Artesanal",
    categoria: CATEGORIAS[2],
    segmento: "Cocada artesanal",
    preco: 0,
    descricao: "Cocada preta artesanal, preparada com coco e ponto caramelizado.",
    ingredientes: "Coco, açúcar e rapadura.",
    conceito: "Receita artesanal de textura marcante e sabor intenso de coco caramelizado.",
    imagem: cocadaPreta,
  },
  {
    id: 4,
    nome: "Limão",
    categoria: CATEGORIAS[1],
    segmento: "Folhado artesanal",
    preco: 0,
    descricao: "Doce folhado com recheio de limão.",
    ingredientes: "Ingredientes a confirmar.",
    conceito: "Sabor cítrico e refrescante em um doce artesanal.",
    imagem: limao,
  },
  {
    id: 5,
    nome: "Maracujá com Chocolate",
    categoria: CATEGORIAS[1],
    segmento: "Folhado artesanal",
    preco: 0,
    descricao: "Doce folhado com a combinação de maracujá e chocolate.",
    ingredientes: "Ingredientes a confirmar.",
    conceito: "Contraste entre a intensidade do chocolate e o frescor do maracujá.",
    imagem: maracujaChocolate,
  },
  {
    id: 6,
    nome: "Morango",
    categoria: CATEGORIAS[1],
    segmento: "Folhado artesanal",
    preco: 0,
    descricao: "Doce folhado com recheio de morango.",
    ingredientes: "Ingredientes a confirmar.",
    conceito: "Sabor de morango em uma massa folhada artesanal.",
    imagem: morango,
  },
];
