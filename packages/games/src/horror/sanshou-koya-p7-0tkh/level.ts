import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の居間（x=-2.5〜2.5, z=0〜8）。無線機 musen, 薪ストーブ maki, 登山靴 tozan, 宿泊名簿 meibo, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#705838");
  const wall = b.mat("#806848");
  const ceil = b.mat("#382818");
  b.room("sk", [0, 0, 4.0], 5, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("musen", b.box("musen", [0.5, 0.4, 0.3], [-1.8, 1.0, 2.0], b.mat("#303030")));
  b.register("maki", b.box("maki", [0.7, 0.9, 0.7], [1.8, 0.45, 3.0], b.mat("#202020")));
  b.register("tozan", b.box("tozan", [0.5, 0.3, 0.6], [-2.0, 0.15, 5.0], b.mat("#503820")));
  b.register("meibo", b.box("meibo", [0.5, 0.1, 0.4], [1.5, 0.9, 6.5], b.mat("#e0d8c0")));
  b.sign("sk-s", ["山小屋", "吹雪の際は　小屋を　出ないこと"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#802020", fg: "#fff0e0" });
  b.lamp("sk", [0, 2.4, 2.4], "#ffc080", 0.09, 6, true);
  b.lamp("sk", [0, 2.4, 5.6], "#ffc080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 6.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
