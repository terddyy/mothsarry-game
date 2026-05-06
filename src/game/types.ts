export type CharacterKey = "her" | "him" | "narrator";

export type Character = {
  name: string;
  description: string;
};

export type DialogueLine = {
  speaker: CharacterKey;
  text: string;
};

export type Chapter = {
  id: string;
  title: string;
  memory: string;
  theme: {
    sky: number;
    ground: number;
    path: number;
    accent: number;
  };
  propKey: string;
  propLabel: string;
  tokenLabel: string;
  dialogue: DialogueLine[];
};

export type Story = {
  title: string;
  subtitle: string;
  characters: {
    her: Character;
    him: Character;
  };
  chapters: Chapter[];
  finalMessage: string;
};

export type StoryProgress = {
  activeChapterIndex: number;
  collectedTokens: string[];
  completed: boolean;
};
