import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * フロア（x=-6〜6, z=0〜14）。ブース phone-a/b/c（register の電話機）、壁の状況ボード wallboard（sign）、
 * 仕切りパーテーション part-0〜3、出口 exit-door。人影 agent は奥の席、supervisor は通路。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e76");
  const wall = b.mat("#c8ccd4");
  const ceil = b.mat("#e0e4ec");
  b.room("floor", [0, 0, 7], 12, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    b.box("part-" + i, [0.08, 1.4, 2.6], [-2 + i * 2.2, 0.7, 7], b.mat("#8a8a92"));
  }
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    const nm = "phone-" + names[i];
    b.register(nm, b.box(nm, [0.3, 0.14, 0.24], [-3 + i * 2.2, 0.8, 3.5 + i * 2.5], b.mat("#222228")));
    b.box("desk-" + i, [1.4, 0.75, 0.8], [-3 + i * 2.2, 0.38, 3.5 + i * 2.5], b.mat("#aaaab2"));
  }
  b.sign("wallboard", ["待ち呼 0 件", "対応中 0 名"], [2.4, 0.8], [0, 2.1, 13.94], Math.PI, { bg: "#101010", fg: "#58e0a8", glow: 0.8 });
  b.sign("rule", ["通話は録音されています"], [1.4, 0.3], [-5.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("floor", [-3, 2.7, 4], "#eef4ff", 0.4, 9, true);
  b.lamp("floor", [3, 2.7, 10], "#eef4ff", 0.4, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("agent", [3, 0, 12.6], { ...fig, cloth: "#404858" }, false).rotation.y = Math.PI;
  b.figure("supervisor", [-5, 0, 10], { ...fig, cloth: "#1a1a24", height: 1.1 }, false).rotation.y = Math.PI / 2;
  return {};
};
