import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 吊り橋の袂の番小屋（x=-2〜2, z=0〜10）。カウンター機 counter, 通行帳 tsuukou, 橋の方向窓 mado, 鈴 suzu, 戸口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605840");
  const wall = b.mat("#706850");
  const ceil = b.mat("#2a2418");
  b.room("tf", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("counter", b.box("counter", [0.4, 0.4, 0.3], [-1.7, 0.9, 3], b.mat("#303030")));
  b.register("tsuukou", b.box("tsuukou", [0.8, 0.1, 0.5], [1.5, 0.9, 5], b.mat("#c0b080")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.1], [0, 1.6, 9.6], b.mat("#101820")));
  b.register("suzu", b.box("suzu", [0.2, 0.3, 0.2], [-1.8, 1.6, 7], b.mat("#c0a040")));
  b.sign("tf-s", ["番小屋", "通行人は　橋を渡りきるまで　数えよ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#383020", fg: "#f0e0a8" });
  b.lamp("tf", [0, 2.4, 3.0], "#f0e0a0", 0.09, 6, true);
  b.lamp("tf", [0, 2.4, 7.0], "#f0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tf-hito", [0.0, 0, 8.6], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tf-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
