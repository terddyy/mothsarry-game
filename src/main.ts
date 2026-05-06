import Phaser from "phaser";

import "./styles.css";
import { EndingScene } from "./scenes/EndingScene";
import { MemoryMapScene } from "./scenes/MemoryMapScene";
import { PreloadScene } from "./scenes/PreloadScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.CANVAS,
  parent: "app",
  width: 800,
  height: 600,
  backgroundColor: "#1f2933",
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [PreloadScene, MemoryMapScene, EndingScene],
};

new Phaser.Game(config);
