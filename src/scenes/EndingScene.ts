import Phaser from "phaser";

import { story } from "../data/story";

export class EndingScene extends Phaser.Scene {
  constructor() {
    super("Ending");
  }

  create() {
    this.cameras.main.setBackgroundColor("#2f243a");

    this.add.rectangle(400, 300, 800, 600, 0xfff1b8, 1);
    this.add.circle(400, 246, 150, 0xf76f8e, 0.18);
    this.add.circle(316, 314, 92, 0xffffff, 0.22);
    this.add.circle(494, 332, 112, 0xffffff, 0.18);

    this.add.image(344, 248, "hero-him").setScale(2.2);
    this.add.image(456, 248, "hero-her").setScale(2.2);
    this.add.image(400, 168, "memory-token").setScale(1.35);

    this.add
      .text(400, 56, "Every Chapter Led Here", {
        color: "#2f243a",
        fontFamily: "Georgia, serif",
        fontSize: "38px",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.add
      .text(400, 364, story.finalMessage, {
        align: "center",
        color: "#2f243a",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "22px",
        lineSpacing: 10,
        wordWrap: { width: 600 },
      })
      .setOrigin(0.5);

    const replay = this.add
      .rectangle(400, 506, 190, 52, 0x2f243a, 0.95)
      .setStrokeStyle(3, 0xf76f8e)
      .setInteractive();
    this.add
      .text(400, 506, "Replay Memories", {
        color: "#fff7ec",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "17px",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    replay.on("pointerdown", () => this.scene.start("MemoryMap"));
    this.input.keyboard?.on("keydown-SPACE", () => this.scene.start("MemoryMap"));
  }
}
