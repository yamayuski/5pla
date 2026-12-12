import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サービスエリアのトラック駐車場とトラックの運転席（x=-3〜3, z=0〜12）。トラックの荷台 nidai, 運転席のドア door3, 自販機 jihanki3, 給油機 kyuyu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38404a");
  const wall = b.mat("#586270");
  const ceil = b.mat("#222a34");
  b.room("sy", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060810"), { locked: true, interactive: false });
  b.register("nidai", b.box("nidai", [1.8, 2.6, 5.0], [-1.8, 1.3, 6], b.mat("#c0c0c0")));
  b.register("door3", b.box("door3", [0.1, 1.6, 1.0], [2.2, 0.8, 4], b.mat("#c84030")));
  b.register("jihanki3", b.box("jihanki3", [0.7, 1.8, 0.6], [2.5, 0.9, 8], b.mat("#3a6a9a")));
  b.register("kyuyu", b.box("kyuyu", [0.5, 1.4, 0.4], [-2.5, 0.7, 9.5], b.mat("#c8a020")));
  b.sign("sy-s", ["サービスエリア", "トラックドライバー　仮眠スペース"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a6a3a", fg: "#ffffff" });
  b.lamp("sy", [0, 3.8, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("sy", [0, 3.8, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kakurego", [1.6, 0, 9.8], { ...fig, cloth: "#101018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kakurego2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
