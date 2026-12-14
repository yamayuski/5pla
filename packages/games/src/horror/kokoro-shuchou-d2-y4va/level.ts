import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 時計修理工房（x=-3〜3, z=0〜11）。修理台 daidai, 柱時計 hashira, 歯車の箱 haguruma, 懐中時計の棚 kaichuu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a48");
  const ceil = b.mat("#2a2018");
  b.room("kc", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("daidai", b.box("daidai", [1.8, 0.9, 0.8], [-1.5, 0.45, 3], b.mat("#5a4028")));
  b.register("hashira", b.box("hashira", [0.6, 2.0, 0.4], [2.5, 1.0, 5], b.mat("#3a2410")));
  b.register("haguruma", b.box("haguruma", [0.5, 0.3, 0.4], [-2.5, 0.9, 7.5], b.mat("#a08840")));
  b.register("kaichuu", b.box("kaichuu", [1.4, 1.2, 0.3], [1.5, 0.6, 10.5], b.mat("#704820")));
  b.sign("kc-s", ["修理工房", "修理中の時計には　触れないでください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403020", fg: "#ffe0a0" });
  b.lamp("kc", [0, 2.8, 3.3], "#ffd890", 0.09, 6, true);
  b.lamp("kc", [0, 2.8, 7.699999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kc-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kc-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
