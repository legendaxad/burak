/**
 * Demo customer accounts (memberType USER).
 *
 * - `memberNick` is the login identifier used by POST /member/login, and the seed key: it is
 *   hashed into the document `_id`, so never rename a nick once seeded.
 * - Passwords are hashed by the existing MemberService.signup (bcrypt), the same path as real
 *   registration.
 * - `avatarUrl` is downloaded once into `uploads/members/seed-<nick>.jpg` and stored as a relative
 *   path, matching how multer-stored member images are referenced.
 * - memberPoint is left at its default (0) because points are earned through orders and seeded
 *   customers have no order history.
 */
export interface SeedMember {
  memberNick: string;
  memberPhone: string;
  memberAddress: string;
  memberDesc: string;
  avatarUrl: string;
  /** When omitted, the shared demo customer password is used (see seed.ts). */
  password?: string;
}

const AVATAR = (gender: "men" | "women", n: number) =>
  `https://randomuser.me/api/portraits/${gender}/${n}.jpg`;

/** Documented demo account. These credentials appear in src/seed/README.md. */
export const DEMO_MEMBER: SeedMember = {
  memberNick: "burak_demo",
  memberPhone: "01077000001",
  memberAddress: "12 Teheran-ro, Gangnam-gu, Seoul",
  memberDesc: "Demo customer account for testing the BURAK app.",
  avatarUrl: AVATAR("women", 68),
  password: "BurakDemo#2026",
};

export const seedMembers: SeedMember[] = [
  DEMO_MEMBER,
  {
    memberNick: "minji_kim",
    memberPhone: "01077000102",
    memberAddress: "45 Itaewon-ro, Yongsan-gu, Seoul",
    memberDesc: "Weekend brunch lover. Shakshuka is my go-to.",
    avatarUrl: AVATAR("women", 44),
  },
  {
    memberNick: "junho.park",
    memberPhone: "01077000103",
    memberAddress: "88 Sejong-daero, Jung-gu, Seoul",
    memberDesc: "Lunch regular from the office down the street.",
    avatarUrl: AVATAR("men", 32),
  },
  {
    memberNick: "seoyeon_lee",
    memberPhone: "01077000104",
    memberAddress: "17 Yeonnam-ro, Mapo-gu, Seoul",
    memberDesc: "Vegetarian, always ordering the falafel wrap.",
    avatarUrl: AVATAR("women", 21),
  },
  {
    memberNick: "daniel_choi",
    memberPhone: "01077000105",
    memberAddress: "203 Olympic-ro, Songpa-gu, Seoul",
    memberDesc: "Kebab enthusiast. Extra chilli, please.",
    avatarUrl: AVATAR("men", 45),
  },
  {
    memberNick: "hana.jung",
    memberPhone: "01077000106",
    memberAddress: "9 Hongik-ro, Mapo-gu, Seoul",
    memberDesc: "Dessert first, always. Baklava is life.",
    avatarUrl: AVATAR("women", 12),
  },
  {
    memberNick: "emre_yilmaz",
    memberPhone: "01077000107",
    memberAddress: "31 Usadan-ro, Yongsan-gu, Seoul",
    memberDesc: "Tastes like home. Ayran and lahmacun every Friday.",
    avatarUrl: AVATAR("men", 76),
  },
  {
    memberNick: "sophia_martin",
    memberPhone: "01077000108",
    memberAddress: "56 Hannam-daero, Yongsan-gu, Seoul",
    memberDesc: "Exchange student who loves Mediterranean food.",
    avatarUrl: AVATAR("women", 33),
  },
  {
    memberNick: "taeyang_han",
    memberPhone: "01077000109",
    memberAddress: "120 Gangnam-daero, Seocho-gu, Seoul",
    memberDesc: "Gym-goer. Grilled chicken and salads.",
    avatarUrl: AVATAR("men", 11),
  },
  {
    memberNick: "yuna_shin",
    memberPhone: "01077000110",
    memberAddress: "74 Wangsimni-ro, Seongdong-gu, Seoul",
    memberDesc: "Coffee and cake in the afternoon.",
    avatarUrl: AVATAR("women", 57),
  },
  {
    memberNick: "aziz_karimov",
    memberPhone: "01077000111",
    memberAddress: "28 Dongdaemun-ro, Dongdaemun-gu, Seoul",
    memberDesc: "Pilaf connoisseur. Always comparing it with Tashkent plov.",
    avatarUrl: AVATAR("men", 52),
  },
  {
    memberNick: "jiwoo_kang",
    memberPhone: "01077000112",
    memberAddress: "6 Seongsui-ro, Seongdong-gu, Seoul",
    memberDesc: "Food photographer. Here for the plating.",
    avatarUrl: AVATAR("women", 79),
  },
  {
    memberNick: "minseok_yoon",
    memberPhone: "01077000113",
    memberAddress: "141 Haeundae-ro, Haeundae-gu, Busan",
    memberDesc: "Orders the lamb chops every visit to Seoul.",
    avatarUrl: AVATAR("men", 64),
  },
  {
    memberNick: "olivia_brown",
    memberPhone: "01077000114",
    memberAddress: "22 Noksapyeong-daero, Yongsan-gu, Seoul",
    memberDesc: "English teacher, big fan of the meze platters.",
    avatarUrl: AVATAR("women", 90),
  },
  {
    memberNick: "hyunwoo_lim",
    memberPhone: "01077000115",
    memberAddress: "35 Banpo-daero, Seocho-gu, Seoul",
    memberDesc: "Family dinners on Sundays.",
    avatarUrl: AVATAR("men", 22),
  },
  {
    memberNick: "chaeyoung_oh",
    memberPhone: "01077000116",
    memberAddress: "63 Sinchon-ro, Seodaemun-gu, Seoul",
    memberDesc: "University student, lahmacun set for lunch.",
    avatarUrl: AVATAR("women", 26),
  },
  {
    memberNick: "lucas_silva",
    memberPhone: "01077000117",
    memberAddress: "14 Bogwang-ro, Yongsan-gu, Seoul",
    memberDesc: "Software engineer working remotely. Iced latte addict.",
    avatarUrl: AVATAR("men", 85),
  },
  {
    memberNick: "seojun_bae",
    memberPhone: "01077000118",
    memberAddress: "97 Dosan-daero, Gangnam-gu, Seoul",
    memberDesc: "Always trying something new on the menu.",
    avatarUrl: AVATAR("men", 3),
  },
  {
    memberNick: "nari_song",
    memberPhone: "01077000119",
    memberAddress: "40 Seongbuk-ro, Seongbuk-gu, Seoul",
    memberDesc: "Hummus and warm flatbread, every time.",
    avatarUrl: AVATAR("women", 50),
  },
  {
    memberNick: "ayse_demir",
    memberPhone: "01077000120",
    memberAddress: "11 Itaewon-ro 27-gil, Yongsan-gu, Seoul",
    memberDesc: "Honest reviewer. The red lentil soup is just like my mother's.",
    avatarUrl: AVATAR("women", 8),
  },
  {
    memberNick: "jaehyun_seo",
    memberPhone: "01077000121",
    memberAddress: "58 Yeouidaero, Yeongdeungpo-gu, Seoul",
    memberDesc: "Team dinners for the finance crew.",
    avatarUrl: AVATAR("men", 40),
  },
  {
    memberNick: "mia_wagner",
    memberPhone: "01077000122",
    memberAddress: "7 Gyeonghuigung-gil, Jongno-gu, Seoul",
    memberDesc: "Pescatarian. Prawn saganaki is the best.",
    avatarUrl: AVATAR("women", 65),
  },
  {
    memberNick: "dohyun_kwon",
    memberPhone: "01077000123",
    memberAddress: "250 Jungang-daero, Dong-gu, Daejeon",
    memberDesc: "Visits whenever business brings me to Seoul.",
    avatarUrl: AVATAR("men", 58),
  },
  {
    memberNick: "soojin_ryu",
    memberPhone: "01077000124",
    memberAddress: "19 Mokdong-ro, Yangcheon-gu, Seoul",
    memberDesc: "Mum of two. The kids love the kofta burgers.",
    avatarUrl: AVATAR("women", 37),
  },
  {
    memberNick: "ethan_nguyen",
    memberPhone: "01077000125",
    memberAddress: "83 Wausan-ro, Mapo-gu, Seoul",
    memberDesc: "Late-night wrap orders after band practice.",
    avatarUrl: AVATAR("men", 29),
  },
  {
    memberNick: "gaeun_moon",
    memberPhone: "01077000126",
    memberAddress: "5 Samil-daero, Jongno-gu, Seoul",
    memberDesc: "Tea lover, spiced milk tea and pistachio cake.",
    avatarUrl: AVATAR("women", 15),
  },
];
