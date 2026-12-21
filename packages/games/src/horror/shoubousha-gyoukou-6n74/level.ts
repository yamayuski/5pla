import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市営霊園の管理事務所（x=-2.5〜2.5, z=0〜10）。埋葬台帳 daichou, 区画図 kukaku, 線香立て senko, 窓 mado7, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38403c");
  const wall = b.mat("#647068");
  const ceil = b.mat("#444c48");
  b.room("hk", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2020"), { locked: true, interactive: false });
  b.register("daichou", b.box("daichou", [0.6, 0.06, 0.45], [-1.8, 0.85, 4], b.mat("#d8d0b8")));
  b.register("kukaku", b.box("kukaku", [1.3, 0.9, 0.05], [2.45, 1.5, 5], b.mat("#e0e8e0")));
  b.register("senko", b.cylinder("senko", 0.15, 0.2, [1.8, 0.9, 7], b.mat("#8a6a40")));
  b.register("mado7", b.box("mado7", [0.05, 1.0, 1.8], [-2.45, 1.6, 8], b.mat("#102018")));
  b.sign("hk-s", ["本日の埋葬は　終了しました", "霊園管理事務所"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#e0e0d8", fg: "#202820" });
  b.lamp("hk", [0, 2.3, 3], "#e0f0e0", 0.1, 5, true);
  b.lamp("hk", [0, 2.3, 7], "#d8e8d8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mourner", [-1.9, 0, 8.5], { ...fig, cloth: "#181c18", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("moja", [0, 0, 9.2], { ...fig, cloth: "#0c100c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
