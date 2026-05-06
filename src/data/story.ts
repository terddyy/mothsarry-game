import type { Story } from "../game/types";

export const story: Story = {
  title: "Memory Lane",
  subtitle: "A little walk through the moments that made us us.",
  characters: {
    her: {
      name: "[Her Name]",
      description: "Gentle, bright, and somehow always the best part of the room.",
    },
    him: {
      name: "[Your Name]",
      description: "A very lucky person carrying a heart full of saved moments.",
    },
  },
  chapters: [
    {
      id: "first-spark",
      title: "Chapter 1: The First Spark",
      memory: "Replace this with the first moment that made you feel something special.",
      theme: {
        sky: 0xfbe7c6,
        ground: 0x8fc7a6,
        path: 0xf7c873,
        accent: 0xf76f8e,
      },
      propKey: "mailbox",
      propLabel: "A tiny note",
      tokenLabel: "First Spark",
      dialogue: [
        {
          speaker: "narrator",
          text: "The path begins where one ordinary day started acting suspiciously magical.",
        },
        {
          speaker: "him",
          text: "This is where I realized I wanted to remember the little things about you.",
        },
        {
          speaker: "her",
          text: "Then keep walking. I want to see what else you saved.",
        },
      ],
    },
    {
      id: "laughing-place",
      title: "Chapter 2: The Laughing Place",
      memory: "Replace this with an inside joke, funny date, or comforting silly moment.",
      theme: {
        sky: 0xd6f3ff,
        ground: 0x9fd6b8,
        path: 0xf2d18b,
        accent: 0xff9f68,
      },
      propKey: "picnic",
      propLabel: "A saved laugh",
      tokenLabel: "Shared Laugh",
      dialogue: [
        {
          speaker: "narrator",
          text: "Some memories are not serious. That is exactly why they matter.",
        },
        {
          speaker: "her",
          text: "I bet you put the funny version of this memory here.",
        },
        {
          speaker: "him",
          text: "Of course. Your laugh deserves its own whole chapter.",
        },
      ],
    },
    {
      id: "favorite-day",
      title: "Chapter 3: Our Favorite Day",
      memory: "Replace this with a place, hobby, food trip, or day you both love.",
      theme: {
        sky: 0xfde2e4,
        ground: 0x83c5be,
        path: 0xffddd2,
        accent: 0xe29578,
      },
      propKey: "camera",
      propLabel: "A soft photo",
      tokenLabel: "Favorite Day",
      dialogue: [
        {
          speaker: "narrator",
          text: "Here is a place where time felt softer around the edges.",
        },
        {
          speaker: "him",
          text: "If I could bottle this day, I would keep it on the shelf forever.",
        },
        {
          speaker: "her",
          text: "Only if we can open it whenever we need a smile.",
        },
      ],
    },
    {
      id: "weathered-together",
      title: "Chapter 4: Weathered Together",
      memory: "Replace this with a hard season, distance, problem, or moment you got through.",
      theme: {
        sky: 0xb8c6db,
        ground: 0x6ea785,
        path: 0xd5bdaf,
        accent: 0x6d597a,
      },
      propKey: "umbrella",
      propLabel: "A brave umbrella",
      tokenLabel: "Together Token",
      dialogue: [
        {
          speaker: "narrator",
          text: "Not every chapter was easy, but easy was never the point.",
        },
        {
          speaker: "her",
          text: "We still found each other, even when the day was heavy.",
        },
        {
          speaker: "him",
          text: "That is one of my favorite kinds of proof.",
        },
      ],
    },
    {
      id: "right-now",
      title: "Chapter 5: Right Now",
      memory: "Replace this with why she matters to you today.",
      theme: {
        sky: 0xfff1b8,
        ground: 0xa8dadc,
        path: 0xf1faee,
        accent: 0xe63946,
      },
      propKey: "heart",
      propLabel: "A full heart",
      tokenLabel: "Right Now",
      dialogue: [
        {
          speaker: "narrator",
          text: "The last memory is not really a memory yet. It is the life you are making now.",
        },
        {
          speaker: "him",
          text: "I love who you are, who we are, and the ordinary days I get to share with you.",
        },
        {
          speaker: "her",
          text: "Then let's take this last piece with us.",
        },
      ],
    },
  ],
  finalMessage:
    "Happy [Anniversary Date], [Her Name]. Thank you for every chapter so far. I cannot wait for the next one.",
};
