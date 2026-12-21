import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海辺の塩田小屋（x=-3〜3, z=0〜11）。釜 kama, 塩の山 shio, 桶 oke, 帳場 chouba, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7468");
  const wall = b.mat("#8a8478");
  const ceil = b.mat("#34302a");
  b.room("es", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [1.6, 0.8, 1.2], [-1.6, 0.4, 3.2], b.mat("#605850")));
  b.register("shio", b.box("shio", [1.0, 0.7, 0.8], [2.4, 0.35, 5], b.mat("#f0ece4")));
  b.register("oke", b.box("oke", [0.6, 0.5, 0.6], [-2.4, 0.25, 7.5], b.mat("#806848")));
  b.register("chouba", b.box("chouba", [0.5, 0.05, 0.35], [2.5, 0.95, 9], b.mat("#d8d0b8")));
  b.sign("es-s", ["塩田小屋", "釜焚き　十二刻"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#504838", fg: "#fffaf0" });
  b.lamp("es", [0, 2.5999999999999996, 3.3], "#fff4e0", 0.09, 6, true);
  b.lamp("es", [0, 2.5999999999999996, 7.699999999999999], "#fff4e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shio-kage", [-1.6, 0, 9], { ...fig, cloth: "#201c18", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shio-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
