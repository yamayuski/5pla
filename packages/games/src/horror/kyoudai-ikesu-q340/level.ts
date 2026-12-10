import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水族館のバックヤード（x=-3〜3, z=0〜11）。大水槽の窓 suisou, 餌の記録 esaki, 給餌用バケツ bucket, 水質パネル panel2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#203848");
  const wall = b.mat("#386078");
  const ceil = b.mat("#2c4c60");
  b.room("kd2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101c28"), { locked: true, interactive: false });
  b.register("suisou", b.box("suisou", [3.0, 1.8, 0.1], [0, 1.8, 10.85], b.mat("#103858")));
  b.register("esaki", b.box("esaki", [0.5, 0.05, 0.4], [-2.0, 0.9, 4], b.mat("#e8e8d8")));
  b.register("bucket", b.cylinder("bucket", 0.25, 0.4, [2.0, 0.2, 5], b.mat("#c8c8c0")));
  b.register("panel2", b.box("panel2", [0.7, 0.6, 0.1], [-2.95, 1.6, 7], b.mat("#c0d0d8")));
  b.sign("kd2-s", ["バックヤード", "関係者以外　立入禁止"], [0.8, 0.4], [0, 2.4, 10.9], Math.PI, { bg: "#104878", fg: "#ffffff" });
  b.lamp("kd2", [0, 2.5, 4], "#c8e8f8", 0.1, 6, true);
  b.lamp("kd2", [0, 2.5, 8], "#c0e0f0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("daibaa", [2.0, 0, 8.5], { ...fig, cloth: "#182c38", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizukage", [0, 0, 10.2], { ...fig, cloth: "#0c1820", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
