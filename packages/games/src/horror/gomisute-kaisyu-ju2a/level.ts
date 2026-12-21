import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 集合住宅のごみ置き場（x=-3〜3, z=0〜9）。ごみ袋の山 fukuro2、金網扉 kanaami、ポスト郵便受け postbox、管理日誌 kanri、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606458");
  const wall = b.mat("#80846c");
  const ceil = b.mat("#40443a");
  b.room("gk", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#12140e"), { locked: true, interactive: false });
  b.register("fukuro2", b.box("fukuro2", [1.6, 0.8, 1.0], [-2.0, 0.4, 4], b.mat("#303838")));
  b.register("kanaami", b.box("kanaami", [1.4, 1.8, 0.1], [2.0, 0.9, 8.8], b.mat("#808880")));
  b.register("postbox", b.box("postbox", [1.0, 0.8, 0.2], [2.6, 1.2, 3], b.mat("#a0a8a0")));
  b.register("kanri", b.box("kanri", [0.4, 0.04, 0.3], [-2.5, 0.95, 7], b.mat("#e0d8c0")));
  b.sign("gk-s", ["ごみ置き場", "出す日を　守りましょう"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#40a060", fg: "#ffffff" });
  b.lamp("gk", [0, 2.4, 2.6999999999999997], "#c8e0b0", 0.09, 6, true);
  b.lamp("gk", [0, 2.4, 6.3], "#c8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jumin", [1.4, 0, 7.4], { ...fig, cloth: "#505050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jumin2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
