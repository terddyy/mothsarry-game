import Phaser from "phaser";

import { story } from "../data/story";
import {
  createProgress,
  getActiveChapter,
  unlockNextChapter,
} from "../game/progress";
import type { Chapter, StoryProgress } from "../game/types";
import { DialogueBox, type DialogueEntry } from "../ui/DialogueBox";

declare global {
  interface Window {
    __MEMORY_LANE_READY__?: boolean;
    __MEMORY_LANE_CHAPTER__?: string;
  }
}

type MovementKeys = {
  W: Phaser.Input.Keyboard.Key;
  A: Phaser.Input.Keyboard.Key;
  S: Phaser.Input.Keyboard.Key;
  D: Phaser.Input.Keyboard.Key;
  E: Phaser.Input.Keyboard.Key;
};

type VisibleGameObject = Phaser.GameObjects.GameObject & {
  setVisible(visible: boolean): Phaser.GameObjects.GameObject;
};

export class MemoryMapScene extends Phaser.Scene {
  private progress!: StoryProgress;
  private player!: Phaser.GameObjects.Sprite;
  private companion!: Phaser.GameObjects.Sprite;
  private prop!: Phaser.GameObjects.Image;
  private token!: Phaser.GameObjects.Image;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys?: MovementKeys;
  private dialogue!: DialogueBox;
  private chapterTitle!: Phaser.GameObjects.Text;
  private promptText!: Phaser.GameObjects.Text;
  private chapterText!: Phaser.GameObjects.Text;
  private tokenText!: Phaser.GameObjects.Text;
  private mobileControls: VisibleGameObject[] = [];
  private mobileVector = new Phaser.Math.Vector2(0, 0);
  private interactionReady = false;
  private tokenReady = false;
  private tokenVisible = false;

  constructor() {
    super("MemoryMap");
  }

  create() {
    this.progress = createProgress(story);
    this.dialogue = new DialogueBox(this);
    this.cameras.main.setBackgroundColor("#1f2933");

    this.cursors = this.input.keyboard?.createCursorKeys();
    this.keys = this.input.keyboard?.addKeys("W,A,S,D,E") as MovementKeys | undefined;
    this.input.keyboard?.on("keydown-SPACE", () => this.tryAdvanceOrInteract());
    this.input.keyboard?.on("keydown-E", () => this.tryAdvanceOrInteract());
    this.input.on("pointerdown", () => {
      if (this.dialogue.isOpen) {
        this.dialogue.advance();
        this.syncMobileControls();
      }
    });

    this.createHud();
    this.createMobileControls();
    this.loadChapter();
    window.__MEMORY_LANE_READY__ = true;
  }

  update() {
    this.syncMobileControls();

    if (this.dialogue.isOpen) {
      return;
    }

    this.updateMovement();
    this.updateCompanion();
    this.updateInteractionState();
  }

  private loadChapter() {
    const chapter = getActiveChapter(story, this.progress);

    this.children.removeAll();
    this.dialogue = new DialogueBox(this);
    this.createEnvironment(chapter);
    this.createCharacters();
    this.createObjects(chapter);
    this.createHud();
    this.createMobileControls();

    this.tokenVisible = false;
    this.token.setVisible(false);
    this.chapterTitle.setText(chapter.title);
    this.chapterText.setText(chapter.memory);
    this.tokenText.setText(
      `${this.progress.collectedTokens.length}/${story.chapters.length} memories`
    );

    this.showIntro(chapter);
    this.syncMobileControls();
    window.__MEMORY_LANE_CHAPTER__ = chapter.id;
  }

  private createEnvironment(chapter: Chapter) {
    this.add.rectangle(400, 300, 800, 600, chapter.theme.sky);
    this.add.rectangle(400, 398, 800, 404, chapter.theme.ground);

    const path = this.add.graphics();
    path.fillStyle(chapter.theme.path, 1);
    path.fillRoundedRect(102, 360, 596, 116, 36);
    path.fillRoundedRect(335, 238, 130, 250, 42);

    for (let index = 0; index < 24; index += 1) {
      const x = 36 + index * 34;
      const y = 520 + Math.sin(index) * 10;
      this.add.circle(x, y, 8, 0xffffff, 0.22);
    }

    this.add.rectangle(400, 78, 800, 104, 0xffffff, 0.16);
    this.add.circle(88, 86, 28, chapter.theme.accent, 0.74);
    this.add.circle(720, 112, 42, 0xffffff, 0.28);
    this.add.circle(656, 88, 22, 0xffffff, 0.22);
  }

  private createCharacters() {
    this.player = this.add.sprite(220, 414, "hero-him").setScale(1.7).setDepth(10);
    this.companion = this.add.sprite(170, 416, "hero-her").setScale(1.7).setDepth(9);
  }

  private createObjects(chapter: Chapter) {
    this.prop = this.add.image(584, 344, chapter.propKey).setScale(1.25).setDepth(7);
    this.add
      .text(510, 280, chapter.propLabel, {
        color: "#2f243a",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
      })
      .setDepth(8);

    this.token = this.add.image(584, 420, "memory-token").setScale(1.1).setDepth(8);
  }

  private createHud() {
    this.add.rectangle(400, 34, 800, 68, 0x2f243a, 0.9).setDepth(50);
    this.chapterTitle = this.add
      .text(24, 16, "", {
        color: "#fff7ec",
        fontFamily: "Georgia, serif",
        fontSize: "22px",
        fontStyle: "bold",
      })
      .setDepth(51);

    this.tokenText = this.add
      .text(628, 18, "", {
        color: "#ffd6a5",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "16px",
      })
      .setDepth(51);

    this.chapterText = this.add
      .text(24, 76, "", {
        color: "#2f243a",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "15px",
        wordWrap: { width: 330 },
        backgroundColor: "rgba(255, 247, 236, 0.72)",
        padding: { x: 12, y: 10 },
      })
      .setDepth(51);

    this.promptText = this.add
      .text(228, 548, "Walk with arrows/WASD. Press Space or E near a memory.", {
        color: "#fff7ec",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "16px",
        backgroundColor: "rgba(47, 36, 58, 0.82)",
        padding: { x: 14, y: 9 },
      })
      .setDepth(51);
  }

  private createMobileControls() {
    this.mobileControls = [];
    const controls = [
      { label: "Up", x: 86, y: 442, vx: 0, vy: -1 },
      { label: "Left", x: 42, y: 492, vx: -1, vy: 0 },
      { label: "Right", x: 130, y: 492, vx: 1, vy: 0 },
      { label: "Down", x: 86, y: 542, vx: 0, vy: 1 },
    ];

    for (const control of controls) {
      const button = this.add
        .rectangle(control.x, control.y, 66, 38, 0x2f243a, 0.78)
        .setStrokeStyle(2, 0xffd6a5)
        .setInteractive()
        .setDepth(55);
      const label = this.add
        .text(control.x, control.y, control.label, {
          color: "#fff7ec",
          fontFamily: "Inter, Arial, sans-serif",
          fontSize: "12px",
        })
        .setOrigin(0.5)
        .setDepth(56);
      this.mobileControls.push(button, label);

      button.on("pointerdown", () => this.mobileVector.set(control.vx, control.vy));
      button.on("pointerup", () => this.mobileVector.set(0, 0));
      button.on("pointerout", () => this.mobileVector.set(0, 0));
    }

    const interactButton = this.add
      .rectangle(714, 506, 104, 58, 0xf76f8e, 0.88)
      .setStrokeStyle(2, 0xfff7ec)
      .setInteractive()
      .on("pointerdown", () => this.tryAdvanceOrInteract())
      .setDepth(55);
    const interactLabel = this.add
      .text(714, 506, "Interact", {
        color: "#fff7ec",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
      })
      .setOrigin(0.5)
      .setDepth(56);
    this.mobileControls.push(interactButton, interactLabel);
  }

  private showIntro(chapter: Chapter) {
    this.dialogue.show(
      [
        {
          speaker: story.title,
          text: `${chapter.title}. Find the glowing memory and keep walking together.`,
        },
      ],
      () => undefined
    );
  }

  private updateMovement() {
    const velocity = new Phaser.Math.Vector2(this.mobileVector.x, this.mobileVector.y);

    if (this.cursors?.left.isDown || this.keys?.A.isDown) {
      velocity.x -= 1;
    }
    if (this.cursors?.right.isDown || this.keys?.D.isDown) {
      velocity.x += 1;
    }
    if (this.cursors?.up.isDown || this.keys?.W.isDown) {
      velocity.y -= 1;
    }
    if (this.cursors?.down.isDown || this.keys?.S.isDown) {
      velocity.y += 1;
    }

    if (velocity.lengthSq() === 0) {
      return;
    }

    velocity.normalize().scale(2.45);
    this.player.x = Phaser.Math.Clamp(this.player.x + velocity.x, 54, 746);
    this.player.y = Phaser.Math.Clamp(this.player.y + velocity.y, 142, 536);
    this.player.setFlipX(velocity.x < 0);
  }

  private updateCompanion() {
    const targetX = this.player.x - 44;
    const targetY = this.player.y + 8;
    this.companion.x = Phaser.Math.Linear(this.companion.x, targetX, 0.05);
    this.companion.y = Phaser.Math.Linear(this.companion.y, targetY, 0.05);
    this.companion.setFlipX(this.player.flipX);
  }

  private updateInteractionState() {
    this.interactionReady = Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      this.prop.x,
      this.prop.y
    ) < 86;
    this.tokenReady =
      this.tokenVisible &&
      Phaser.Math.Distance.Between(this.player.x, this.player.y, this.token.x, this.token.y) < 70;

    if (this.tokenReady) {
      this.promptText.setText("Press Space, E, or Interact to collect this memory token.");
    } else if (this.interactionReady) {
      this.promptText.setText("Press Space, E, or Interact to open this memory.");
    } else {
      this.promptText.setText("Walk with arrows/WASD. Press Space or E near a memory.");
    }
  }

  private tryAdvanceOrInteract() {
    if (this.dialogue.isOpen) {
      this.dialogue.advance();
      this.syncMobileControls();
      return;
    }

    if (this.tokenReady) {
      unlockNextChapter(story, this.progress);

      if (this.progress.completed) {
        window.__MEMORY_LANE_CHAPTER__ = "ending";
        this.scene.start("Ending", { progress: this.progress });
        return;
      }

      this.loadChapter();
      return;
    }

    if (this.interactionReady) {
      this.startMemoryDialogue();
    }
  }

  private startMemoryDialogue() {
    const chapter = getActiveChapter(story, this.progress);
    const characterNames = {
      her: story.characters.her.name,
      him: story.characters.him.name,
      narrator: "Memory",
    };
    const entries: DialogueEntry[] = chapter.dialogue.map((line) => ({
      speaker: characterNames[line.speaker],
      text: line.text,
    }));

    this.dialogue.show(entries, () => {
      this.tokenVisible = true;
      this.token.setVisible(true);
      this.tweens.add({
        targets: this.token,
        y: 404,
        yoyo: true,
        repeat: -1,
        duration: 900,
        ease: "Sine.inOut",
      });
      this.promptText.setText("A memory token appeared. Step closer and collect it.");
      this.syncMobileControls();
    });
    this.syncMobileControls();
  }

  private syncMobileControls() {
    const visible = !this.dialogue.isOpen;
    for (const control of this.mobileControls) {
      control.setVisible(visible);
    }
  }
}
