import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 秘湯の脱衣所（x=-3〜3, z=0〜9）。脱衣籠 kago、体重計 taijuu、休憩の椅子 isu7、掛け時計 tokei2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a50");
  const wall = b.mat("#9a8a68");
  const ceil = b.mat("#584a34");
  b.room("og", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c160e"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [1.4, 0.4, 0.6], [-2.0, 0.2, 3], b.mat("#c0a060")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [2.4, 0.05, 3.5], b.mat("#e0e0d8")));
  b.register("isu7", b.box("isu7", [0.8, 0.5, 0.6], [2.2, 0.25, 6], b.mat("#704020")));
  b.register("tokei2", b.box("tokei2", [0.4, 0.4, 0.05], [-2.9, 1.8, 5], b.mat("#c0a060")));
  b.sign("og-s", ["脱衣所", "貸切　一組のみ"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#a08040", fg: "#201008" });
  b.lamp("og", [0, 2.4, 2.6999999999999997], "#f0e0b0", 0.09, 6, true);
  b.lamp("og", [0, 2.4, 6.3], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuya", [0.2, 0, 7.4], { ...fig, cloth: "#f0f0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuya2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
