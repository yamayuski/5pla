import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 稜線の避難小屋（x=-3〜3, z=0〜5）。南壁に入口 hut-door（z=0）、北壁にガラス戸 glass-pane（z=5）、
 * 中央にストーブ stove（灯り group stove は update で徐々に弱まり、stoke で復活）、東壁に無線機 radio、西に二段ベッド。
 * 外は霧の岩場。人影 watcher（ガラス戸の外 z=5.9）と hiker（入口の外 z=-0.9）。
 * フック：stoke（薪をくべる。200秒以降は湿っていて効かない）、gust（風でドアが鳴る）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#5a4028");
  const plank = b.mat("#6a5438");
  const rock = b.mat("#2a2c2e");
  const glass = b.mat("#0a1018", { alpha: 0.35, specular: 0.9 });
  const iron = b.mat("#222426", { specular: 0.4 });

  b.room("hut", [0, 0, 2.5], 6, 5, 2.6, { floor: plank, wall: wood, ceiling: wood }, ["s", "n"]);
  b.wallWithGap("south", "x", [0, 0, 0], 6, 2.6, [0, 1.0, 2.0], wood);
  b.wallWithGap("north", "x", [0, 0, 5], 6, 2.6, [0, 1.6, 1.8], wood);
  b.door("hut-door", [-0.5, 0, 0], 1.0, 2.0, 0, wood, { open: false, interactive: false });
  b.box("glass-pane", [1.6, 1.8, 0.04], [0, 0.9, 5], glass, { collide: true }).isPickable = false;
  b.box("ground", [60, 0.2, 40], [0, -0.1, -2], rock);
  b.box("ground-n", [60, 0.2, 20], [0, -0.1, 15], rock);
  for (let i = 0; i < 8; i++) {
    b.box(`boulder-${i}`, [1.2 + (i % 3) * 0.6, 0.8 + (i % 2) * 0.7, 1.4], [-9 + i * 2.6, 0.5, -7 - (i % 3) * 2], rock, { collide: false });
  }
  const stove = b.box("stove", [0.6, 0.8, 0.6], [0, 0.4, 2.4], iron);
  b.register("stove", stove);
  b.box("pipe", [0.12, 1.8, 0.12], [0, 1.7, 2.4], iron, { collide: false });
  const lampObj = b.lamp("stove", [0, 0.9, 2.4], "#ff8a30", 1.0, 8, false);
  const radio = b.box("radio", [0.5, 0.35, 0.3], [2.7, 1.0, 3.2], b.mat("#2a3a2a"));
  b.register("radio", radio);
  b.box("radio-table", [0.6, 0.9, 0.6], [2.7, 0.45, 3.2], wood);
  b.sign("radio-dial", ["145.80 MHz", "遭難者 応答願う"], [0.4, 0.2], [2.44, 1.08, 3.2], -Math.PI / 2, { bg: "#0a1408", fg: "#a0ff80", glow: 0.7 });
  b.box("bunk-a", [1.0, 0.3, 2.0], [-2.4, 0.4, 3.6], plank);
  b.box("bunk-b", [1.0, 0.3, 2.0], [-2.4, 1.3, 3.6], plank, { collide: false });
  b.sign("log-book", ["山小屋 利用心得", "夜に戸を叩く者には", "返事をしないこと"], [0.9, 0.6], [-2.95, 1.6, 1.5], Math.PI / 2, { bg: "#e8e0c8", fg: "#2a1a0a", glow: 0.2 });
  const watcher = b.figure("watcher", [0, 0, 5.9], { skin: "#a8b0b0", cloth: "#20282a", hair: "#080a0a", eyes: "#000000", longHair: true, height: 1.0 }, false);
  watcher.rotation.y = Math.PI;
  const hiker = b.figure("hiker", [0, 0, -0.9], { skin: "#b8c0bc", cloth: "#c04030", hair: "#080808", eyes: "#000000", longHair: false, height: 1.05 }, false);
  hiker.rotation.y = 0;

  let level = 1;
  let dead = false;
  lampObj.light.setEnabled(true);
  return {
    update: (g, dt) => {
      level = Math.max(0, level - dt / 55);
      lampObj.light.intensity = dead ? 0 : lampObj.baseIntensity * (0.15 + 0.85 * level) * (0.92 + 0.08 * Math.sin(g.elapsed * 13));
    },
    custom: {
      stoke: (g) => {
        if (!dead && g.elapsed < 200) {
          level = 1;
          g.audio?.play("thud", { x: 0, y: 0.5, z: 2.4 }, 0.5);
        } else {
          g.audio?.play("whisper", { x: 0, y: 0.5, z: 2.4 }, 0.4);
        }
      },
      stoveDie: () => {
        dead = true;
      },
    },
  };
};
