import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 送電鉄塔の保守足場（x=-2〜2, z=0〜12）。工具袋 kougu、安全帯の固定具 anzen、点検札 satsu、碍子 gaishi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#6a727a");
  const ceil = b.mat("#2a2e34");
  b.room("tt", [0, 0, 6.0], 4, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c0e"), { locked: true, interactive: false });
  b.register("kougu", b.box("kougu", [0.5, 0.4, 0.3], [-1.4, 0.2, 3], b.mat("#806030")));
  b.register("anzen", b.box("anzen", [0.3, 0.3, 0.3], [1.5, 1.0, 4.5], b.mat("#c04020")));
  b.register("satsu", b.box("satsu", [0.4, 0.3, 0.05], [-1.8, 1.5, 7], b.mat("#e0d890")));
  b.register("gaishi", b.box("gaishi", [0.5, 0.6, 0.5], [1.4, 1.8, 9], b.mat("#e0e0d8")));
  b.sign("tt-s", ["鉄塔", "点検済　十三基目"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c0a020", fg: "#202020" });
  b.lamp("tt", [0, 3.1999999999999997, 3.5999999999999996], "#d0e0f0", 0.09, 6, true);
  b.lamp("tt", [0, 3.1999999999999997, 8.399999999999999], "#d0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hoshuin", [0.8, 0, 9.8], { ...fig, cloth: "#c06020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hoshuin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
