import Phaser from "phaser";

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super("Preload");
  }

  preload() {
    this.load.image("hero-him", "/assets/hero-him.svg");
    this.load.image("hero-her", "/assets/hero-her.svg");
    this.load.image("memory-token", "/assets/memory-token.svg");
    this.load.image("mailbox", "/assets/mailbox.svg");
    this.load.image("picnic", "/assets/picnic.svg");
    this.load.image("camera", "/assets/camera.svg");
    this.load.image("umbrella", "/assets/umbrella.svg");
    this.load.image("heart", "/assets/heart.svg");
  }

  create() {
    this.scene.start("MemoryMap");
  }
}
