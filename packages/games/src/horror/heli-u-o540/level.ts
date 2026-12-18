import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院屋上のヘリポート詰所（x=-2〜2, z=0〜10）。着陸灯のスイッチ switch, 風向計 kazamuki, 消火器 shoka, 点検表 hyou, 屋上への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a626a");
  const wall = b.mat("#464e56");
  const ceil = b.mat("#1a2026");
  b.room("hu", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("switch", b.box("switch", [0.4, 0.4, 0.15], [-1.8, 1.3, 2.8], b.mat("#c0a020")));
  b.register("kazamuki", b.box("kazamuki", [0.2, 1.5, 0.2], [1.6, 0.75, 4.8], b.mat("#c0c0c0")));
  b.register("shoka", b.box("shoka", [0.3, 0.6, 0.3], [-1.5, 0.3, 6.8], b.mat("#b02020")));
  b.register("hyou", b.box("hyou", [0.7, 0.5, 0.1], [1.2, 1.4, 9.8], b.mat("#c8c8b8")));
  b.sign("hu-s", ["詰所", "夜間の　着陸は　なし"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#1a2026", fg: "#c0d8f0" });
  b.lamp("hu", [0, 2.4, 3.0], "#c0d8f0", 0.09, 6, true);
  b.lamp("hu", [0, 2.4, 7.0], "#c0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hu-hito", [0.0, 0, 8.4], { ...fig, cloth: "#040508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hu-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
