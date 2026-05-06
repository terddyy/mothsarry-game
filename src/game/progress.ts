import type { Story, StoryProgress } from "./types";

export function createProgress(_story: Story): StoryProgress {
  return {
    activeChapterIndex: 0,
    collectedTokens: [],
    completed: false,
  };
}

export function getActiveChapter(story: Story, progress: StoryProgress) {
  return story.chapters[progress.activeChapterIndex];
}

export function unlockNextChapter(story: Story, progress: StoryProgress) {
  const chapter = getActiveChapter(story, progress);

  if (!progress.collectedTokens.includes(chapter.id)) {
    progress.collectedTokens.push(chapter.id);
  }

  if (progress.activeChapterIndex >= story.chapters.length - 1) {
    progress.completed = true;
    progress.activeChapterIndex = story.chapters.length - 1;
    return;
  }

  progress.activeChapterIndex += 1;
}
