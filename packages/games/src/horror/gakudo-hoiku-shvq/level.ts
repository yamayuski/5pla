import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学童クラブの工作室（x=-3〜3, z=0〜11）。作品棚 sakuhin, 絵の壁 kabe-e, 粘土 nendo, 小さな椅子 isu2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8a0");
  const wall = b.mat("#f0e0b8");
  const ceil = b.mat("#b0a078");
  b.room("gh", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c10"), { locked: true, interactive: false });
  b.register("sakuhin", b.box("sakuhin", [0.5, 1.4, 1.6], [-2.7, 0.7, 4], b.mat("#c8b080")));
  b.register("kabe-e", b.box("kabe-e", [1.8, 1.0, 0.05], [2.95, 1.4, 6], b.mat("#f0ead8")));
  b.register("nendo", b.box("nendo", [0.5, 0.1, 0.5], [2.3, 0.75, 3], b.mat("#c04040")));
  b.register("isu2", b.box("isu2", [0.4, 0.4, 0.4], [-2.2, 0.2, 8], b.mat("#e0a030")));
  b.sign("gh-s", ["工作室", "みんなで　かたづけよう"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#e0a030", fg: "#ffffff" });
  b.lamp("gh", [0, 2.4, 3.3], "#fff8d0", 0.09, 6, true);
  b.lamp("gh", [0, 2.4, 7.699999999999999], "#fff8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo", [-1.6, 0, 9.2], { ...fig, cloth: "#383430", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
