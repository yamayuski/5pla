import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** エレベーター昇降路（x=-1.5〜1.5, z=0〜14）。ロープ rope, 制御盤 seigyo, 階数表示 kaisu, 非常梯子 hashigo, 点検扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e70");
  const wall = b.mat("#7a7e80");
  const ceil = b.mat("#2a2c2e");
  b.room("sk", [0, 0, 7.0], 3, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("rope", b.box("rope", [0.1, 3.0, 0.1], [-1.2, 1.5, 3.5], b.mat("#303030")));
  b.register("seigyo", b.box("seigyo", [0.8, 1.4, 0.3], [1.2, 0.7, 6.0], b.mat("#506060")));
  b.register("kaisu", b.box("kaisu", [0.6, 0.3, 0.1], [0.0, 2.6, 9.0], b.mat("#a02020")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [-1.3, 1.2, 11.5], b.mat("#808080")));
  b.sign("sk-s", ["昇降路", "点検中　かご内に　立ち入り禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c0a020", fg: "#100c00" });
  b.lamp("sk", [0, 3.1999999999999997, 4.2], "#d0e0ff", 0.09, 6, true);
  b.lamp("sk", [0, 3.1999999999999997, 9.799999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 12.6], { ...fig, cloth: "#02020a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
