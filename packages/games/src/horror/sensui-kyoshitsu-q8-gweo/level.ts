import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スイミングスクールのプールサイド（x=-4〜4, z=0〜16）。コースロープ rope, ビート板 bito, 監視台 kanshi, 更衣室の扉 koui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a8a9a");
  const wall = b.mat("#7aaabc");
  const ceil = b.mat("#304a58");
  b.room("sk", [0, 0, 8.0], 8, 16, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020608"), { locked: true, interactive: false });
  b.register("rope", b.box("rope", [0.1, 0.1, 3.0], [-1.5, 0.1, 6], b.mat("#e0e040")));
  b.register("bito", b.box("bito", [0.5, 0.1, 0.8], [1.0, 0.1, 9], b.mat("#2080d0")));
  b.register("kanshi", b.box("kanshi", [0.8, 1.6, 0.8], [3.4, 0.8, 5], b.mat("#d0d0d0")));
  b.register("koui", b.box("koui", [1.0, 2.0, 0.1], [-3.5, 1.0, 13], b.mat("#a0a8a8")));
  b.sign("sk-s", ["プール", "遊泳禁止　夜間は　監視員が　おりません"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#206080", fg: "#ffffff" });
  b.lamp("sk", [0, 4.3, 4.8], "#c0f0ff", 0.09, 6, true);
  b.lamp("sk", [0, 4.3, 11.2], "#c0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 14.4], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
