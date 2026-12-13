import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の干潟と見張り小屋（x=-3〜3, z=0〜13）。熊手 kumade, 貝の網 ami, 潮見表 shiomi, 杭 kui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4854");
  const wall = b.mat("#4a5864");
  const ceil = b.mat("#141a20");
  b.room("sh", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080c"), { locked: true, interactive: false });
  b.register("kumade", b.box("kumade", [0.3, 1.0, 0.1], [-2.4, 0.5, 3], b.mat("#808890")));
  b.register("ami", b.box("ami", [0.6, 0.4, 0.6], [2.3, 0.2, 5], b.mat("#608090")));
  b.register("shiomi", b.box("shiomi", [0.6, 0.8, 0.05], [-2.9, 1.5, 8], b.mat("#e0e8f0")));
  b.register("kui", b.box("kui", [0.2, 1.6, 0.2], [2.4, 0.8, 10], b.mat("#504030")));
  b.sign("sh-s", ["見張り小屋", "本日　大潮　干潮二十二時"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#203038", fg: "#d8f0ff" });
  b.lamp("sh", [0, 2.8, 3.9], "#a8c8e0", 0.09, 6, true);
  b.lamp("sh", [0, 2.8, 9.1], "#a8c8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shio-hito", [-1.8, 0, 10], { ...fig, cloth: "#080e14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shio-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
