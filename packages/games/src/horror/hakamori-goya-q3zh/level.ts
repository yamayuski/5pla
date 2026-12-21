import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の霊園の管理小屋（x=-3〜3, z=0〜10）。台帳 daicho, スコップ scoop, 線香の箱 senko, 古い提灯 chochin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a463c");
  const wall = b.mat("#5a564a");
  const ceil = b.mat("#2a2a22");
  b.room("hm", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("daicho", b.box("daicho", [0.8, 0.1, 0.6], [0, 0.9, 3], b.mat("#403020")));
  b.register("scoop", b.box("scoop", [0.15, 1.2, 0.1], [-2.6, 0.6, 5], b.mat("#707070")));
  b.register("senko", b.box("senko", [0.4, 0.3, 0.3], [2.4, 0.15, 6.5], b.mat("#a08060")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-2.4, 1.6, 8.5], b.mat("#c04030")));
  b.sign("hm-s", ["管理小屋", "埋葬予定　本日　〇三基　（無縁仏　一基）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2c3024", fg: "#e0f0d0" });
  b.lamp("hm", [0, 2.3, 3.0], "#c8d8b0", 0.09, 6, true);
  b.lamp("hm", [0, 2.3, 7.0], "#c8d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hm-hito", [0.0, 0, 8.0], { ...fig, cloth: "#080a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hm-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
