import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 避難所の体育館（x=-4〜4, z=0〜13）。名簿 meibo, 段ボール間仕切り danbo, 防災ラジオ bosai, 非常灯 hijo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7858");
  const wall = b.mat("#a89880");
  const ceil = b.mat("#706858");
  b.room("hn", [0, 0, 6.5], 8, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3830"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [0.5, 0.05, 0.4], [0.5, 0.8, 3], b.mat("#e8e0d0")));
  b.register("danbo", b.box("danbo", [0.1, 1.6, 2.4], [-2.5, 0.8, 7], b.mat("#b89860")));
  b.register("bosai", b.box("bosai", [0.3, 0.2, 0.15], [3.5, 0.9, 6], b.mat("#e0a020")));
  b.register("hijo", b.box("hijo", [0.6, 0.25, 0.1], [0, 2.5, 12.9], b.mat("#20c060")));
  b.sign("hn-s", ["避難所　受付", "ペットは　別室"], [0.9, 0.5], [0, 2.1, 12.9], Math.PI, { bg: "#e8e8e0", fg: "#a02020" });
  b.lamp("hn", [0, 3.0, 4], "#d8d0b8", 0.1, 8, true);
  b.lamp("hn", [0, 3.0, 10], "#d0c8b0", 0.08, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinan", [3.0, 0, 9], { ...fig, cloth: "#605848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yurei2", [0, 0, 12.0], { ...fig, cloth: "#181410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
