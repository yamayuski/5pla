import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 防波堤（x=-3〜3, z=0〜24 の細長い堤防）。竿 rod-1〜3（堤防の縁 x=2.6）、クーラー cooler、
 * 常夜灯 lamp、先端の灯台 beacon。波で出口側の柵 gate は閉じる。
 * 人影 angler は隣の釣り人、drowned は堤防の縁から。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6c70");
  const wall = b.mat("#2a3038");
  b.room("pier", [0, 0, 12], 6, 24, 3.0, { floor, wall, ceiling: b.mat("#05060e") }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("gate", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a5a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.register("rod-" + (i + 1), b.cylinder("rod-" + (i + 1), 1.6, 0.05, [2.6, 0.8, 6 + i * 3.5], b.mat("#202020"), { collide: false, diameterTop: 0.02, tess: 6 }));
  }
  b.register("cooler", b.box("cooler", [0.8, 0.5, 0.5], [-1.5, 0.25, 7], b.mat("#2a6a9a")));
  b.sign("beacon", ["防波堤灯台"], [0.5, 0.25], [0, 2.4, 23.9], Math.PI, { bg: "#cc2020", fg: "#fff", glow: 0.9 });
  b.sign("rule", ["釣り人の皆様へ", "夜間は二人以上で"], [1.0, 0.4], [-2.95, 1.6, 4], Math.PI / 2, { bg: "#f0ecd8", fg: "#222" });
  b.lamp("pier", [0, 2.8, 5], "#fff0c0", 0.4, 10, true);
  b.lamp("pier", [0, 2.8, 15], "#fff0c0", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("angler", [-1.8, 0, 14], { ...fig, cloth: "#3a4a3a" }, false).rotation.y = Math.PI / 2;
  b.figure("drowned", [2.6, 0, 11], { ...fig, cloth: "#101820", longHair: true }, false).rotation.y = -Math.PI / 2;
  return {};
};
