import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山中の鉄塔脚部と点検小屋（x=-2.5〜2.5, z=0〜12）。碍子盤 gaishi, 工具箱 kogu, 無線機 musen, 安全ロープ rope, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707870");
  const wall = b.mat("#485048");
  const ceil = b.mat("#04060a");
  b.room("tt", [0, 0, 6.0], 5, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("gaishi", b.box("gaishi", [1.2, 1.4, 0.6], [-1.6, 1.0, 2.8], b.mat("#c0c8b0")));
  b.register("kogu", b.box("kogu", [1.2, 0.6, 0.6], [1.8, 0.3, 5.0], b.mat("#c04020")));
  b.register("musen", b.box("musen", [0.8, 0.6, 0.5], [-1.8, 0.9, 7.4], b.mat("#404840")));
  b.register("rope", b.box("rope", [0.5, 0.5, 0.5], [1.8, 0.8, 9.2], b.mat("#e0c040")));
  b.sign("tt-s", ["点検小屋", "高圧　注意　登る　な　上　から　声　が　する"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#04060a", fg: "#b0d0ff" });
  b.lamp("tt", [0, 3.0, 3.5999999999999996], "#b0d0ff", 0.09, 6, true);
  b.lamp("tt", [0, 3.0, 8.399999999999999], "#b0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tt-hito", [0.0, 0, 10.4], { ...fig, cloth: "#000102", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
