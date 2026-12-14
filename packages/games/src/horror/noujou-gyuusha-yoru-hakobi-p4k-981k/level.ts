import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の牛舎（x=-3〜3, z=0〜16）。牛の柵 saku, 飼料袋 shiryou, 搾乳機 sakunyuu, ランタン lantern, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706850");
  const wall = b.mat("#605840");
  const ceil = b.mat("#18140c");
  b.room("gy", [0, 0, 8.0], 6, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040402"), { locked: true, interactive: false });
  b.register("saku", b.box("saku", [0.1, 1.2, 5.0], [-1.2, 0.6, 6], b.mat("#908060")));
  b.register("shiryou", b.box("shiryou", [0.8, 0.5, 0.5], [2.2, 0.25, 3], b.mat("#c0a870")));
  b.register("sakunyuu", b.box("sakunyuu", [0.5, 0.8, 0.5], [2.4, 0.4, 9], b.mat("#a0a0a8")));
  b.register("lantern", b.box("lantern", [0.2, 0.3, 0.2], [-2.4, 0.15, 2.5], b.mat("#e0c060")));
  b.sign("gy-s", ["牛舎", "搾乳　午前五時　（それまで　見回り）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#403828", fg: "#ffe8b0" });
  b.lamp("gy", [0, 3.8, 4.8], "#ffd890", 0.09, 6, true);
  b.lamp("gy", [0, 3.8, 11.2], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gy-hito", [1.8, 0, 12.5], { ...fig, cloth: "#100c06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gy-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
