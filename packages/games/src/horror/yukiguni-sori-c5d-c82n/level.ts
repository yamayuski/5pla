import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪国の橇小屋（x=-3〜3, z=0〜12）。橇 sori, 薪 maki, 石油缶 kan, 鈴 suzu, 戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6258");
  const wall = b.mat("#7a7266");
  const ceil = b.mat("#2a2620");
  b.room("yg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050506"), { locked: true, interactive: false });
  b.register("sori", b.box("sori", [1.0, 0.5, 2.2], [-2.0, 0.25, 3.5], b.mat("#5a3a20")));
  b.register("maki", b.box("maki", [1.6, 1.0, 0.6], [2.3, 0.5, 5.5], b.mat("#6a4a2a")));
  b.register("kan", b.box("kan", [0.4, 0.6, 0.4], [-2.5, 0.3, 8], b.mat("#a03020")));
  b.register("suzu", b.box("suzu", [0.2, 0.2, 0.2], [2.4, 1.8, 10], b.mat("#c0a040")));
  b.sign("yg-s", ["橇小屋", "雪の夜は　外へ出ないこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a3a40", fg: "#d0e0f0" });
  b.lamp("yg", [0, 2.8, 3.5999999999999996], "#c8e0ff", 0.09, 6, true);
  b.lamp("yg", [0, 2.8, 8.399999999999999], "#c8e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yg-hito", [0.0, 0, 10.8], { ...fig, cloth: "#080a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
