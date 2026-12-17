import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋内型トランクルーム（x=-2〜2, z=0〜12）。十七番の扉 juunana, 段ボール danbo, 台車 daisha, 管理盤 kanri, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a98");
  const wall = b.mat("#aaaaa8");
  const ceil = b.mat("#4a4a48");
  b.room("tr", [0, 0, 6.0], 4, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("juunana", b.box("juunana", [1.2, 2.0, 0.1], [-1.8, 1.0, 3.0], b.mat("#808890")));
  b.register("danbo", b.box("danbo", [0.8, 0.6, 0.8], [1.5, 0.3, 5.0], b.mat("#b09060")));
  b.register("daisha", b.box("daisha", [0.6, 0.9, 0.9], [-1.5, 0.45, 7.5], b.mat("#305080")));
  b.register("kanri", b.box("kanri", [0.4, 0.6, 0.2], [1.8, 1.2, 9.5], b.mat("#202020")));
  b.sign("tr-s", ["トランクルーム", "利用時間　二十四時間　（防犯カメラ作動中）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304860", fg: "#f0f8ff" });
  b.lamp("tr", [0, 2.4, 3.5999999999999996], "#e8f0ff", 0.09, 6, true);
  b.lamp("tr", [0, 2.4, 8.399999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tr-hito", [0.0, 0, 10.4], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
