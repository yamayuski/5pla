import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の公園の紙芝居小屋（x=-2〜2, z=0〜10）。紙芝居の舞台 butai, 自転車 jitensha, 水飴の瓶 ame, 古いベンチ bench, 公園の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a58");
  const wall = b.mat("#4a4a3a");
  const ceil = b.mat("#10120a");
  b.room("km", [0, 0, 5.0], 4, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010200"), { locked: true, interactive: false });
  b.register("butai", b.box("butai", [1.4, 1.2, 0.4], [-0.4, 0.6, 6.0], b.mat("#7a5a30")));
  b.register("jitensha", b.box("jitensha", [1.6, 0.9, 0.3], [1.4, 0.45, 3.0], b.mat("#404040")));
  b.register("ame", b.box("ame", [0.3, 0.4, 0.3], [-1.7, 0.9, 4.2], b.mat("#c89030")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [1.4, 0.25, 8.0], b.mat("#6a5a40")));
  b.sign("km-s", ["公園", "紙芝居は　夕方五時まで　日没後は　お帰りください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#10120a", fg: "#ffe8b0" });
  b.lamp("km", [0, 2.8, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("km", [0, 2.8, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030300", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
