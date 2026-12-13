import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公園の倉庫小屋（x=-3〜3, z=0〜11）。回転遊具 kaiten, ブランコ buranko, 砂場 sunaba, 水飲み場 mizu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58584a");
  const wall = b.mat("#68685a");
  const ceil = b.mat("#202018");
  b.room("ky", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("kaiten", b.box("kaiten", [1.4, 0.4, 1.4], [-1.8, 0.2, 3.5], b.mat("#c04040")));
  b.register("buranko", b.box("buranko", [1.2, 1.8, 0.1], [2.4, 0.9, 5.5], b.mat("#606060")));
  b.register("sunaba", b.box("sunaba", [1.2, 0.15, 1.0], [-2.2, 0.08, 8], b.mat("#c0a870")));
  b.register("mizu", b.box("mizu", [0.3, 0.9, 0.3], [2.6, 0.45, 9.2], b.mat("#909898")));
  b.sign("ky-s", ["倉庫小屋", "園内　夜間立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#302c24", fg: "#f4f0d8" });
  b.lamp("ky", [0, 2.4, 3.3], "#d8e0c0", 0.09, 6, true);
  b.lamp("ky", [0, 2.4, 7.699999999999999], "#d8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuugu-hito", [1.6, 0, 8.6], { ...fig, cloth: "#101008", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuugu-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
