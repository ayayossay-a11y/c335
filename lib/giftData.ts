export interface GiftData {
  senderName: string;
  receiverName: string;
  envelopeImage: string;
  cardMessage: string;
  birthdayImage: string;
  birthdayTitle: string;
  birthdayText: string;
  balloonImage: string;
  birthdayWishesTitle: string;
  birthdayWishesMessage: string;
  thingsWeWannaDo: string[];
  loveLetterTitle?: string;
  loveLetterSubtitle?: string;
  loveLetterParagraphs?: string[];
  musicCoverImage: string;
  musicUrl: string;
  songLink: string;
  songTitle: string;
}

const defaultThings: string[] = [
  "Get engaged & build a beautiful life together 💍",
  "Help me achieve my dream (getting into medical school) while you’re by my side.🫂",
  "Travel together to all our dream destinations ✈️",
  "We support each other through every difficult time♥️",
  "Grow old together, loving you more every single day 🤍",
];

export const defaultLoveLetterParagraphs: string[] = [
  "To my Ahmed, loving you is the easiest and most beautiful thing I've ever done.",
  "You are my safe place, my warmth, and the only person I can be truly myself with.",
  "I love the man you are—your gentle heart, your reassuring voice, and your sweet smile.",
  "I choose you through the easy days and the hard ones, today and for all our years ahead.",
  "Happy 20th birthday to my forever favorite person, my heart, and my future.",
  "Always and forever, your favorite lady. 🤍",
];

const ahmedGift: GiftData = {
  senderName: "menna",
  receiverName: "moaz",
  envelopeImage: "/images/envelope-placeholder.png",
  cardMessage: "Check out these awesome surprises made just for you, moaz! ✨",
  birthdayImage: "/images/kid-placeholder.jpg",
  birthdayTitle: "To my favorite person,",
  birthdayText:
    `العمر كله ليك يمعاذي 
ربنا يجعل السنين الجايه كلها احن عليك من اللي قبلها 
ربنا يبعد عننا اي حاجه وحشه ويسهل علينا مشوارنا
كل سنين العمر وانت جمبي يحبيبي♥️`,
  balloonImage: "/images/cat.png",
  birthdayWishesTitle: "Happy 22th Birthday, moaz! 🎂✨",
  birthdayWishesMessage:
    `كل سنه وانت طيب وبخير يحبيبي ومعايا 
ربنا يخليك ليا ونفضل سوا طول العمر 
كل سنه وانت حبيبي
العمر كله ليك يحبيبي وافضل فخوره بيك طول العمر ربنا يباركلي فيك يا اجمل حاجه ف حياتي ويخليك ليا
عشت كل حاجه ع ايدك وشوفت احلي ايام حياتي معاك ومعرفتش يعني اي حب غير ع ايدك 
فيه حاجات كتير بينا محدش يعرفها غير انا وانت عمر ما حد هيفهمها ولا هيعرف مدي قربنا من بعض وان كل لحظه بنعيشها سوا حتي لو صعبه بنعديها 
انا مبعرفش اعدي حاجه فحياتي من غيرك ولا هعرف اكمل طريقتي لو انت مش فيه 
ربنا م يحرمني من وجودك ولا من حنيتك عليا ابدا يحبيب عمري🫂♥️♥️♥️♥️♥️♥️♥️♥️♥️
`,
  thingsWeWannaDo: defaultThings,
  loveLetterTitle: "The little things I love about you",
  loveLetterSubtitle: "To My Ahmed, With All My Love <3",
  loveLetterParagraphs: defaultLoveLetterParagraphs,
  musicCoverImage: "/images/song-cover.jpg",
  musicUrl: "/music/our-song.mp3",
  songLink: "https://www.youtube.com/watch?v=puzYc7lyDBM&feature=shared",
  songTitle: "Our Special Track",
};

const giftData: Record<string, GiftData> = {
  ahmed: ahmedGift,
  amir: ahmedGift,
  aya: {
    ...ahmedGift,
    senderName: "Aya",
    cardMessage: "Check out these awesome surprises for YOU!",
  },
};

export default giftData;