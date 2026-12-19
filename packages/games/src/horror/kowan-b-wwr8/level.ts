import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ガントリークレーン上の運転室と通路（x=-2〜2, z=0〜10）。操作レバー lever, 無線機 radio, 非常用ヘルメット helmet, 窓 mado, 梯子口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8088");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#101820");
  b.room("kw", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010308"), { locked: true, interactive: false });
  b.register("lever", b.box("lever", [0.5, 0.8, 0.5], [-1.4, 0.4, 2.8], b.mat("#404850")));
  b.register("radio", b.box("radio", [0.5, 0.4, 0.3], [1.6, 1.0, 4.4], b.mat("#303030")));
  b.register("helmet", b.box("helmet", [0.4, 0.3, 0.4], [-1.6, 0.9, 6.2], b.mat("#e8c020")));
  b.register("mado", b.box("mado", [1.4, 1.0, 0.1], [0.0, 1.5, 9.6], b.mat("#a0b8c0")));
  b.sign("kw-s", ["運転室", "夜間　単独作業　禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#101820", fg: "#ffb070" });
  b.lamp("kw", [0, 2.1999999999999997, 3.0], "#ffb070", 0.09, 6, true);
  b.lamp("kw", [0, 2.1999999999999997, 7.0], "#ffb070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kw-hito", [0.0, 0, 8.4], { ...fig, cloth: "#02040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kw-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
