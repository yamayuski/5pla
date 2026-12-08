import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 観光用の鍾乳洞の奥（通路 x=-1.5〜1.5, z=0〜38、天井 2.6m）。入口側 z=1 に焚火ランタン lantern（灯り group lantern）、
 * z=8・18・28 に「声を出す」石 yell-1〜3。z=3 に落石 rockfall（最初は開いている門扱いで、slam で塞ぐ）。
 * 突き当たりの地底湖（z=32〜38）の手前に小さな人影 child（height 0.6）。
 * 壁は不規則な岩の箱、鍾乳石 stalactite-* が天井から下がる。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const rock = b.mat("#3a3630");
  const rockLight = b.mat("#5a5448");
  const floor = b.mat("#2a2a26", { specular: 0.4 });
  const water = b.mat("#04080c", { alpha: 0.8, specular: 0.9 });

  b.box("cave-floor", [4, 0.2, 38], [0, -0.1, 19], floor);
  b.box("cave-ceil", [4.6, 0.3, 38], [0, 2.75, 19], rock, { collide: false });
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 19; i++) {
      const w = 0.6 + ((i * 7 + (sx > 0 ? 3 : 0)) % 5) * 0.18;
      b.box(`wall-${sx}-${i}`, [w, 2.8, 2.1], [sx * (1.6 + (i % 3) * 0.12), 1.4, 1 + i * 2], i % 2 ? rock : rockLight);
    }
  }
  b.box("end-wall", [4.6, 2.8, 0.4], [0, 1.4, 38.2], rock);
  b.box("start-wall", [4.6, 2.8, 0.4], [0, 1.4, -0.2], rock);
  for (let i = 0; i < 14; i++) {
    b.box(`stalactite-${i}`, [0.12, 0.5 + (i % 4) * 0.2, 0.12], [-1.2 + ((i * 5) % 7) * 0.4, 2.5 - (i % 4) * 0.1, 3 + i * 2.5], rockLight, { collide: false });
  }
  b.box("lake", [4, 0.04, 6], [0, -0.02, 35], water, { collide: false }).isPickable = false;
  b.box("lantern-body", [0.3, 0.4, 0.3], [-1.0, 0.2, 1.5], b.mat("#222"), { collide: false });
  b.lamp("lantern", [-1.0, 0.7, 1.5], "#ffb060", 0.9, 8, false);
  b.sign("map", ["洞内案内", "往復 約40分", "声を出すと 反響します"], [0.8, 0.55], [1.45, 1.5, 0.8], -Math.PI / 2, { bg: "#e8e0c0", fg: "#302010", glow: 0.2 });
  for (const [i, z] of [[1, 8], [2, 18], [3, 28]] as const) {
    const s = b.box(`yell-${i}`, [0.7, 0.5, 0.7], [0.9, 0.25, z], rockLight);
    b.register(`yell-${i}`, s);
    b.sign(`yell-tag-${i}`, ["ここで 声をどうぞ"], [0.5, 0.2], [0.55, 0.5, z], Math.PI / 2, { bg: "#e8e0c0", fg: "#301808", glow: 0.35 });
  }
  b.door("rockfall", [-2, 0, 3.5], 4, 2.6, 0, rock, { open: true, interactive: false });
  const child = b.figure("child", [0, 0, 30], { skin: "#e0e0dc", cloth: "#f0f0ec", hair: "#060606", eyes: "#000000", longHair: true, height: 0.6 }, false);
  child.rotation.y = Math.PI;
  return {};
};
