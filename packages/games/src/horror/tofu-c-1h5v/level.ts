import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 豆腐工場の製造室（x=-2〜2, z=0〜11）。凝固槽 gyoko, 水槽の桶 oke, 型箱 katabako, 計量機 keiryo, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d8");
  const wall = b.mat("#b0bcbc");
  const ceil = b.mat("#4a5254");
  b.room("tf", [0, 0, 5.5], 4, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020404"), { locked: true, interactive: false });
  b.register("gyoko", b.box("gyoko", [1.6, 0.8, 1.2], [-1.0, 0.4, 3.0], b.mat("#a8b4b4")));
  b.register("oke", b.box("oke", [0.9, 0.5, 0.9], [1.5, 0.25, 5.0], b.mat("#7a6a48")));
  b.register("katabako", b.box("katabako", [0.8, 0.4, 0.6], [-1.6, 0.2, 7.0], b.mat("#b8c0c0")));
  b.register("keiryo", b.box("keiryo", [0.5, 1.0, 0.5], [1.6, 0.5, 9.0], b.mat("#808888")));
  b.sign("tf-s", ["製造室", "手洗い　消毒　帽子の着用"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a5254", fg: "#f4fff8" });
  b.lamp("tf", [0, 2.8, 3.3], "#f4fff8", 0.09, 6, true);
  b.lamp("tf", [0, 2.8, 7.699999999999999], "#f4fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tf-hito", [0.0, 0, 9.6], { ...fig, cloth: "#040505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tf-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
