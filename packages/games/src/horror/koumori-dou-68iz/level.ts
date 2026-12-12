import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 洞窟の調査拠点（x=-3〜3, z=0〜13）。調査台 chousadai, 野帳 yacho, 捕獲網 ami, 赤色ライト akalight, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3438");
  const wall = b.mat("#2c282c");
  const ceil = b.mat("#1c181c");
  b.room("kd", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("chousadai", b.box("chousadai", [1.2, 0.8, 0.7], [-2.0, 0.4, 3.5], b.mat("#605850")));
  b.register("yacho", b.box("yacho", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("ami", b.box("ami", [0.1, 1.8, 0.1], [-2.7, 0.9, 8], b.mat("#808070")));
  b.register("akalight", b.box("akalight", [0.3, 0.3, 0.3], [2.5, 1.2, 9.5], b.mat("#c02020")));
  b.sign("kd-s", ["洞窟", "調査　個体数　四百十二"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403038", fg: "#ffe0e0" });
  b.lamp("kd", [0, 3.1999999999999997, 3.9], "#ff8080", 0.09, 6, true);
  b.lamp("kd", [0, 3.1999999999999997, 9.1], "#ff8080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("koumori-hito", [1.6, 0, 10.8], { ...fig, cloth: "#100c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("koumori-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
