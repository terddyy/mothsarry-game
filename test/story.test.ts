import { describe, expect, it } from "vitest";

import { story } from "../src/data/story";
import {
  createProgress,
  getActiveChapter,
  unlockNextChapter,
} from "../src/game/progress";

describe("anniversary story data", () => {
  it("contains five ordered memory chapters with interaction copy", () => {
    expect(story.chapters).toHaveLength(5);
    expect(story.chapters.map((chapter) => chapter.id)).toEqual([
      "first-spark",
      "laughing-place",
      "favorite-day",
      "weathered-together",
      "right-now",
    ]);

    for (const chapter of story.chapters) {
      expect(chapter.title.length).toBeGreaterThan(0);
      expect(chapter.memory.length).toBeGreaterThan(0);
      expect(chapter.dialogue.length).toBeGreaterThanOrEqual(3);
      expect(chapter.tokenLabel.length).toBeGreaterThan(0);
    }
  });

  it("keeps personal details editable through placeholders", () => {
    expect(story.characters.her.name).toBe("[Her Name]");
    expect(story.characters.him.name).toBe("[Your Name]");
    expect(story.finalMessage).toContain("[Anniversary Date]");
  });
});

describe("chapter progression", () => {
  it("starts on the first chapter and unlocks chapters one at a time", () => {
    const progress = createProgress(story);

    expect(getActiveChapter(story, progress).id).toBe("first-spark");

    unlockNextChapter(story, progress);
    expect(getActiveChapter(story, progress).id).toBe("laughing-place");

    unlockNextChapter(story, progress);
    expect(getActiveChapter(story, progress).id).toBe("favorite-day");
  });

  it("marks the game complete after the final memory", () => {
    const progress = createProgress(story);

    for (let index = 0; index < story.chapters.length; index += 1) {
      unlockNextChapter(story, progress);
    }

    expect(progress.completed).toBe(true);
    expect(progress.activeChapterIndex).toBe(story.chapters.length - 1);
  });
});
