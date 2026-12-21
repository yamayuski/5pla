import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の絵馬掛所の小屋（x=-3〜3, z=0〜10）。絵馬の壁 ema, 授与所の帳面 juyo, 賽銭箱 saisen, 御神木の窓 goshin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c3c2c");
  const wall = b.mat("#7c6448");
  const ceil = b.mat("#58442f");
  b.room("je", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241810"), { locked: true, interactive: false });
  b.register("ema", b.box("ema", [2.0, 1.8, 0.1], [-2.9, 1.5, 5], b.mat("#c8a870")));
  b.register("juyo", b.box("juyo", [0.5, 0.05, 0.4], [1.0, 0.9, 3.5], b.mat("#e8e0c8")));
  b.register("saisen", b.box("saisen", [0.9, 0.5, 0.5], [2.3, 0.25, 6.5], b.mat("#6a4a2a")));
  b.register("goshin", b.box("goshin", [0.05, 1.4, 1.6], [2.95, 1.7, 8.5], b.mat("#101810")));
  b.sign("je-s", ["絵馬は　一願に　一枚", "願い事は　叶います"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#a82820", fg: "#f8f0d8" });
  b.lamp("je", [0, 2.5, 3], "#f0d8a0", 0.1, 6, true);
  b.lamp("je", [0, 2.5, 7], "#e8d098", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miko", [1.8, 0, 8.5], { ...fig, cloth: "#382418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("negai", [0, 0, 9.2], { ...fig, cloth: "#100804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
