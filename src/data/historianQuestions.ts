export type HistorianQuestion = {
  questions: string[];
  keywords?: string[];
  answer: string;
  link?: string;
  linkText?: string;
};

export const historianQuestions: HistorianQuestion[] = [
  {
    questions: [
      "Who won the first CFFL championship?",
      "Who was the first CFFL champion?",
      "Who won the inaugural championship?",
    ],
    answer:
      "Danny won the inaugural CFFL championship in 2006 with Best Brother 06.",
    link: "/season/2006",
    linkText: "View 2006 Season Review",
  },

 {
  questions: [
    "Who has the smallest penis?",
  ],
  answer:
    "That's easy, Matt. It was measured at 6 cm.",
}, 

{
  questions: [
    "Who is the gayest?",
  ],
  answer:
    "This isn't a matter of opinion, the answer is Matt",
},   
  
  {
    questions: [
      "Who won the 2011 championship as a sixth seed?",
      "Who was the sixth seed champion in 2011?",
    ],
    answer:
      "Drew won the 2011 CFFL championship as the No. 6 seed with #4.",
    link: "/season/2011",
    linkText: "View 2011 Season Review",
  },
{
    questions: [
      "Who is the biggest trash talker?",
      "Who talks the most trash in CFFL?",
    ],
    keywords: ["trash", "talk"],
    answer:
      "The CFFL group chat has plenty of candidates, but nobody has officially claimed the crown.",
  },  
];
