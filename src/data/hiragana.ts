export type Kana = {
  character: string;
  romaji: string;
  sound: string;
  example: string;
  exampleMeaning: string;
};

export const hiragana: Kana[] = [
  { character: "あ", romaji: "a", sound: "ah", example: "あさ", exampleMeaning: "morning" },
  { character: "い", romaji: "i", sound: "ee", example: "いえ", exampleMeaning: "house" },
  { character: "う", romaji: "u", sound: "oo", example: "うみ", exampleMeaning: "sea" },
  { character: "え", romaji: "e", sound: "eh", example: "えき", exampleMeaning: "station" },
  { character: "お", romaji: "o", sound: "oh", example: "おと", exampleMeaning: "sound" },
];
