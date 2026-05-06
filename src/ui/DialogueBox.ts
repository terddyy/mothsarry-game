import Phaser from "phaser";

export type DialogueEntry = {
  speaker: string;
  text: string;
};

export class DialogueBox {
  private readonly panel: Phaser.GameObjects.Rectangle;
  private readonly speakerText: Phaser.GameObjects.Text;
  private readonly bodyText: Phaser.GameObjects.Text;
  private readonly hintText: Phaser.GameObjects.Text;
  private entries: DialogueEntry[] = [];
  private index = 0;
  private onComplete?: () => void;

  constructor(scene: Phaser.Scene) {
    this.panel = scene.add
      .rectangle(400, 508, 720, 138, 0x2f243a, 0.94)
      .setStrokeStyle(4, 0xffd6a5)
      .setScrollFactor(0)
      .setDepth(100)
      .setVisible(false);

    this.speakerText = scene.add
      .text(72, 454, "", {
        color: "#ffd6a5",
        fontFamily: "Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
      })
      .setScrollFactor(0)
      .setDepth(101)
      .setVisible(false);

    this.bodyText = scene.add
      .text(72, 484, "", {
        color: "#fff7ec",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "17px",
        lineSpacing: 8,
        wordWrap: { width: 650 },
      })
      .setScrollFactor(0)
      .setDepth(101)
      .setVisible(false);

    this.hintText = scene.add
      .text(594, 552, "Space / tap", {
        color: "#f4acb7",
        fontFamily: "Inter, Arial, sans-serif",
        fontSize: "14px",
      })
      .setScrollFactor(0)
      .setDepth(101)
      .setVisible(false);
  }

  get isOpen() {
    return this.panel.visible;
  }

  show(entries: DialogueEntry[], onComplete: () => void) {
    this.entries = entries;
    this.index = 0;
    this.onComplete = onComplete;
    this.setVisible(true);
    this.renderCurrentEntry();
  }

  advance() {
    if (!this.isOpen) {
      return;
    }

    this.index += 1;

    if (this.index >= this.entries.length) {
      this.setVisible(false);
      this.onComplete?.();
      return;
    }

    this.renderCurrentEntry();
  }

  private renderCurrentEntry() {
    const entry = this.entries[this.index];

    this.speakerText.setText(entry.speaker);
    this.bodyText.setText(entry.text);
  }

  private setVisible(visible: boolean) {
    this.panel.setVisible(visible);
    this.speakerText.setVisible(visible);
    this.bodyText.setVisible(visible);
    this.hintText.setVisible(visible);
  }
}
