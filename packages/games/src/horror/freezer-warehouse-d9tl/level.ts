import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 冷凍倉庫の庫内（x=-4〜4, z=0〜22、天井 4m）。南の重い断熱扉 freezer-door（z=0）から入る。
 * 庫内の温度表示 temp（temp-b/c は後半）。ラックの列（x=±2 の高い棚が z=4〜18）の通路が中央。突き当たり z=21 に受け取るパレット pallet（調べる）。
 * ビニールのれん curtain（z=11 に一枚、薄く向こうが透ける）。人影 frozen1〜3（霜まみれの作業員）。灯り group cold（庫内灯 z=5/12/18）。
 * フック：breath（吐く息の音）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9aa0", { specular: 0.5 });
  const wall = b.mat("#c8d4d8");
  const rack = b.mat("#6a7a86", { specular: 0.4 });
  const boxMat = b.mat("#a89878");
  const frost = b.mat("#dff4ff", { alpha: 0.35 });

  b.room("freezer", [0, 0, 11], 8, 22, 4, { floor, wall, ceiling: wall }, ["s"]);
  b.wallWithGap("south", "x", [0, 0, 0], 8, 4, [0, 1.2, 2.2], wall);
  b.door("freezer-door", [-0.6, 0, 0], 1.2, 2.2, 0, b.mat("#9aa8ae", { specular: 0.5 }), { open: true, interactive: false });
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const z = 4.5 + i * 2;
      b.box(`rack-${sx}-${i}`, [1.2, 3.2, 1.6], [sx * 2.5, 1.6, z], rack);
      for (let lv = 0; lv < 3; lv++) {
        b.box(`crate-${sx}-${i}-${lv}`, [1.0, 0.7, 1.4], [sx * 2.5, 0.45 + lv * 1.0, z], boxMat, { collide: false });
      }
    }
  }
  const curtain = b.box("curtain", [2.8, 2.6, 0.04], [0, 1.4, 11], frost, { collide: false });
  curtain.isPickable = false;
  const pallet = b.box("pallet", [1.2, 0.6, 1.0], [0, 0.3, 20], b.mat("#b0a080"));
  b.register("pallet", pallet);
  b.sign("pallet-tag", ["ピッキング指示", "パレット No.0"], [0.7, 0.3], [0, 1.0, 19.45], Math.PI, { bg: "#f0f4f0", fg: "#a01818", glow: 0.4 });
  b.sign("temp", ["庫内  -25 ℃", "入室  30分まで"], [0.8, 0.4], [0, 2.3, 0.1], Math.PI, { bg: "#08101a", fg: "#80d8ff", glow: 0.9 });
  const tb = b.sign("temp-b", ["庫内  -40 ℃", "入室  　　　"], [0.8, 0.4], [0, 2.3, 0.12], Math.PI, { bg: "#08101a", fg: "#ffd060", glow: 0.9 });
  const tc = b.sign("temp-c", ["庫内  -273 ℃", "在室  二名"], [0.8, 0.4], [0, 2.3, 0.14], Math.PI, { bg: "#200808", fg: "#ff4040", glow: 1.0 });
  tb.setEnabled(false);
  tc.setEnabled(false);
  b.sign("safety", ["内側からも 開けられます", "非常ボタンを 押してください"], [0.8, 0.4], [-3.94, 1.6, 2.0], Math.PI / 2, { bg: "#f0ecd8", fg: "#103060", glow: 0.3 });
  b.lamp("cold", [0, 3.8, 5], "#dff4ff", 0.8, 9, true);
  b.lamp("cold", [0, 3.8, 12], "#dff4ff", 0.8, 9, true);
  b.lamp("cold", [0, 3.8, 18], "#dff4ff", 0.8, 9, true);
  const st = { skin: "#c8e0e8", cloth: "#4a6a8a", hair: "#d8e8f0", eyes: "#000000", longHair: false, height: 1.0 };
  const f1 = b.figure("frozen1", [0, 0, 16], st, false);
  f1.rotation.y = Math.PI;
  const f2 = b.figure("frozen2", [0.9, 0, 8], st, false);
  f2.rotation.y = Math.PI;
  const f3 = b.figure("frozen3", [0, 0, 19], { ...st, cloth: "#8a4a4a" }, false);
  f3.rotation.y = Math.PI;
  return {
    custom: {
      breath: (g) => {
        g.audio?.play("breath", { x: 0, y: 1.5, z: 3 }, 0.6);
      },
    },
  };
};
