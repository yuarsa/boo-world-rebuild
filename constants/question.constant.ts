import { usersMockData } from "./user.constant";

export const questionMockData = {
  id: "dwsQOX/what-would-you-choose-a-relationship-full-of",
  title:
    "What would you choose: a relationship full of adventures or a peaceful one?",
  createdAt: "11/7/2025",
  views: 597,
  commentsCount: 4077,
  tags: ["questions"],
};

export const commentsMockData = [
  {
    id: "1",
    content: "A healthy relationship requires both adventure and peace. 💕",
    author: usersMockData[0],
    createdAt: "2mo",
    likes: 293,
    replies: 19,
    awards: 1,
  },
  {
    id: "2",
    content: "Y'all getting dates and relationships?!",
    author: usersMockData[3],
    createdAt: "2mo",
    likes: 101,
    replies: 19,
    gifUrl: "https://media.tenor.com/T8eUDtb8KcUAAAAM/you-guys.gif",
  },
  {
    id: "3",
    content: '"Full of adventures" whatever that means... I think.',
    author: {
      id: "5",
      name: "Jill",
      avatarUrl:
        "https://images.prod.boo.dating/uRPBHKbWszPYj6csQZARThFumHu2/1742035471838417dce3db6aa7f7113d6cab791f410f4.jpg/xs.webp",
      personality: "INFP",
      zodiac: "Pisces",
    },
    createdAt: "2mo",
    likes: 66,
    replies: 4,
    gifUrl:
      "https://media.tenor.com/7hjmysnrT7QAAAAM/shaq-shaquille-o-neal.gif",
  },
  {
    id: "4",
    content:
      "Never like a boring relationship... So I would choose both adventure one at the same time you a have peace of mind with your partner... It is simply precious to have peace in a relationship because it is connected to your soul and mind... And it is also essential to be in a relationship that would let you be yourself, feel safe and feel home... 🫠🫶",
    author: {
      id: "6",
      name: "🔆🥨🔅Koffy🔅🌰🔆",
      avatarUrl:
        "https://images.prod.boo.dating/JLjBfYC8B4TxkxktHt5HaohSpVI3/1767423738239579a4355c8d00dc708ad45430bde3649.jpg/xs.webp",
      personality: "ESFJ",
      zodiac: "Sagittarius",
      enneagram: "8w7",
    },
    createdAt: "2mo",
    likes: 39,
    replies: 7,
    awards: 1,
    gifUrl:
      "https://media.tenor.com/V3-PluWl6YYAAAAM/i-just-like-both-options-shea-whitney.gif",
  },
];
