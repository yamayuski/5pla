import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 港の防潮堤と水門操作室（x=-3〜3, z=0〜14）。水門ハンドル gate, 潮位計 chouikei, 警報灯 keihou, 救命浮環 kyuumei, 操作室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788080");
  const wall = b.mat("#485458");
  const ceil = b.mat("#04080c");
  b.room("sm", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("gate", b.box("gate", [0.8, 1.2, 0.8], [-2.0, 0.6, 3.0], b.mat("#804020")));
  b.register("chouikei", b.box("chouikei", [0.5, 1.8, 0.3], [2.4, 0.9, 5.2], b.mat("#c0c0b0")));
  b.register("keihou", b.box("keihou", [0.4, 0.4, 0.4], [-2.2, 2.4, 8.0], b.mat("#e02020")));
  b.register("kyuumei", b.box("kyuumei", [0.8, 0.2, 0.8], [2.0, 0.1, 10.0], b.mat("#e06020")));
  b.sign("sm-s", ["操作室", "高潮　警報　水門　閉鎖　後　は　開け　ない"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#04080c", fg: "#ffc8a0" });
  b.lamp("sm", [0, 2.8, 4.2], "#ffc8a0", 0.09, 6, true);
  b.lamp("sm", [0, 2.8, 9.799999999999999], "#ffc8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm-hito", [0.0, 0, 12.2], { ...fig, cloth: "#000204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
