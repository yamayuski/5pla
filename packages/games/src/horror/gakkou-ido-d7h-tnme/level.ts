import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧校舎の中庭（x=-3〜3, z=0〜13）。井戸 ido, 鉄棒 tetsubou, 二宮金次郎像 ninomiya, 花壇 kadan, 校舎の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a48");
  const wall = b.mat("#5a6a58");
  const ceil = b.mat("#1a241a");
  b.room("gi", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030503"), { locked: true, interactive: false });
  b.register("ido", b.box("ido", [1.2, 0.9, 1.2], [0, 0.45, 4], b.mat("#605848")));
  b.register("tetsubou", b.box("tetsubou", [2.4, 1.2, 0.1], [-1.6, 0.6, 7], b.mat("#808080")));
  b.register("ninomiya", b.box("ninomiya", [0.5, 1.2, 0.5], [2.4, 0.6, 9], b.mat("#707068")));
  b.register("kadan", b.box("kadan", [1.6, 0.3, 0.8], [-2.2, 0.15, 11], b.mat("#503820")));
  b.sign("gi-s", ["中庭", "井戸　立入禁止　（蓋を　開けないこと）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2a3a2a", fg: "#c0f0d0" });
  b.lamp("gi", [0, 3.8, 3.9], "#c0f0c8", 0.09, 6, true);
  b.lamp("gi", [0, 3.8, 9.1], "#c0f0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gi-hito", [0.0, 0, 11.8], { ...fig, cloth: "#040804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gi-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
