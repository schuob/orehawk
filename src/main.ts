import Phaser from 'phaser';
import { EndScene } from './scenes/EndScene';
import { GameScene } from './scenes/GameScene';
import { TitleScene } from './scenes/TitleScene';

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#141319',
  scale: { mode: Phaser.Scale.RESIZE, width: window.innerWidth, height: window.innerHeight },
  scene: [TitleScene, GameScene, EndScene],
});
