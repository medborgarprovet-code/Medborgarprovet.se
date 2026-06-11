// Quiz questions for Samhällskunskap subtopics.
// Keyed as: societyQuiz[topicId][subtopicIndex]

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export const societyQuiz: Record<string, Record<number, QuizQuestion[]>> = {
  "landet-sverige": {
    0: [
      {
        question: "Hur många länder ingår i Norden?",
        options: ["Tre", "Fyra", "Fem", "Sex"],
        correctIndex: 2,
      },
      {
        question: "Vilket land är störst i Norden?",
        options: ["Norge", "Finland", "Danmark", "Sverige"],
        correctIndex: 3,
      },
      {
        question: "Vad heter Sveriges nordligaste punkt?",
        options: ["Smygehuk", "Kebnekaise", "Treriksröset", "Gotland"],
        correctIndex: 2,
      },
      {
        question: "Hur långt är det från Sveriges nordligaste till sydligaste punkt?",
        options: ["800 kilometer", "1 200 kilometer", "1 600 kilometer", "2 000 kilometer"],
        correctIndex: 2,
      },
      {
        question: "Vilket hav ligger vid Sveriges östra kust?",
        options: ["Kattegatt", "Atlanten", "Skagerrak", "Östersjön"],
        correctIndex: 3,
      },
      {
        question: "Varför har Sverige ett mildare klimat än andra länder på samma breddgrad?",
        options: [
          "För att Sverige har mycket skog",
          "För att Golfströmmen för varmt vatten mot Europa",
          "För att Sverige ligger nära ekvatorn",
          "För att fjällen skyddar mot kall luft",
        ],
        correctIndex: 1,
      },
      {
        question: "Vad kallas den period när Sverige var täckt av tjock is?",
        options: ["Snötiden", "Kalla perioden", "Istiden", "Glacialtiden"],
        correctIndex: 2,
      },
      {
        question: "Vad heter de tre största sjöarna i Sverige?",
        options: [
          "Mälaren, Hjälmaren och Siljan",
          "Vänern, Vättern och Mälaren",
          "Vänern, Mälaren och Storsjön",
          "Vättern, Bolmen och Hjälmaren",
        ],
        correctIndex: 1,
      },
      {
        question: "Vad heter Sveriges högsta berg?",
        options: ["Sarek", "Sylarna", "Akka", "Kebnekaise"],
        correctIndex: 3,
      },
      {
        question: "Ungefär hur många öar finns det i Sverige?",
        options: ["10 000", "100 000", "250 000", "500 000"],
        correctIndex: 2,
      },
    ],
  },
};
