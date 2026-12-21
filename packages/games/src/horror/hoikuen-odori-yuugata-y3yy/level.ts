import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保育園の教室（x=-3〜3, z=0〜10）。名簿 meiboH、お昼寝布団 futonH、靴箱 kutsubako、積み木の棚 tsumiki、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8a878");
  const wall = b.mat("#e8c898");
  const ceil = b.mat("#8a6a48");
  b.room("hu", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a1c10"), { locked: true, interactive: false });
  b.register("meiboH", b.box("meiboH", [0.4, 0.05, 0.3], [-2.4, 0.95, 3], b.mat("#f0e8d0")));
  b.register("futonH", b.box("futonH", [1.6, 0.2, 1.0], [1.5, 0.1, 4.5], b.mat("#a0c0e0")));
  b.register("kutsubako", b.box("kutsubako", [1.6, 0.9, 0.4], [-2.2, 0.45, 7], b.mat("#d0a060")));
  b.register("tsumiki", b.box("tsumiki", [1.0, 1.0, 0.4], [2.5, 0.5, 8], b.mat("#e0a040")));
  b.sign("hu-s", ["保育園", "お迎えの確認"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d08040", fg: "#ffffff" });
  b.lamp("hu", [0, 2.4, 3.0], "#ffd8a0", 0.09, 6, true);
  b.lamp("hu", [0, 2.4, 7.0], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("enji", [0.8, 0, 7.8], { ...fig, cloth: "#e0c0a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("enji2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
