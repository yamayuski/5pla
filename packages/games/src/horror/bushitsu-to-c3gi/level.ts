import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 部室棟の廊下（x=-3〜3, z=0〜22）。部室の扉 club-a/b/c（register の扉板）、鍵束の掛け板 keys（register）、
 * 廊下の掲示板 notice（sign）、出口 exit-door。人影 captain は廊下の奥、member は扉の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8678");
  const wall = b.mat("#c8c4b4");
  const ceil = b.mat("#d8d4c4");
  b.room("hall", [0, 0, 11], 6, 22, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("club-" + names[i], b.box("club-" + names[i], [0.08, 2.0, 0.9], [i % 2 === 0 ? -2.95 : 2.95, 1.0, 6 + i * 5.5], b.mat("#6a5a3a")));
    b.sign("plate-" + i, [["野球部", "剣道部", "放送部"][i] ?? "部"], [0.5, 0.3], [i % 2 === 0 ? -2.9 : 2.9, 2.2, 6 + i * 5.5], i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  }
  b.register("keys", b.box("keys", [0.5, 0.6, 0.05], [2.95, 1.5, 2.5], b.mat("#3a3a3a")));
  b.sign("notice", ["部室棟 使用規則", "二十時 完全施錠"], [1.0, 0.5], [-2.95, 1.7, 2.5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("hall", [0, 2.7, 4], "#fff4d0", 0.4, 9, true);
  b.lamp("hall", [0, 2.7, 11], "#fff4d0", 0.35, 9, true);
  b.lamp("hall", [0, 2.7, 18], "#fff4d0", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("captain", [0, 0, 20.5], { ...fig, cloth: "#c8c8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("member", [-2.2, 0, 12], { ...fig, cloth: "#2a3a6a" }, false).rotation.y = Math.PI / 2;
  return {};
};
