import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マリーナの管理棟（x=-3〜3, z=0〜12）。係留ロープ rope, 風向計 kazamuki, 救命浮環 ukiwa2, ハーバー日誌 nisshi2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#486068");
  const wall = b.mat("#688088");
  const ceil = b.mat("#243038");
  b.room("mn", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060c10"), { locked: true, interactive: false });
  b.register("rope", b.box("rope", [0.2, 0.2, 2.0], [-2.5, 0.1, 3.5], b.mat("#c8c0a0")));
  b.register("kazamuki", b.box("kazamuki", [0.2, 1.8, 0.2], [2.7, 0.9, 4.5], b.mat("#a0a8a8")));
  b.register("ukiwa2", b.box("ukiwa2", [0.6, 0.15, 0.6], [-2.5, 0.9, 8], b.mat("#e04040")));
  b.register("nisshi2", b.box("nisshi2", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#e0d8c0")));
  b.sign("mn-s", ["管理棟", "霧　入出港　禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4088a0", fg: "#ffffff" });
  b.lamp("mn", [0, 2.5999999999999996, 3.5999999999999996], "#d0f0ff", 0.09, 6, true);
  b.lamp("mn", [0, 2.5999999999999996, 8.399999999999999], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yotto-h", [-1.7, 0, 9.8], { ...fig, cloth: "#c8d8e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yotto-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
