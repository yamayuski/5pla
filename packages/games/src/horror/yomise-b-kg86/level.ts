import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祭りの跡の境内（x=-3〜3, z=0〜12）。金魚の水槽 kingyo, 提灯 chochin, 屋台の骨組み yatai, 賽銭箱 saisen, 石段の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6048");
  const wall = b.mat("#4a4030");
  const ceil = b.mat("#0e0a10");
  b.room("ym", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02000a"), { locked: true, interactive: false });
  b.register("kingyo", b.box("kingyo", [1.6, 0.6, 1.0], [-2.0, 0.3, 3.0], b.mat("#f08030")));
  b.register("chochin", b.box("chochin", [0.5, 0.5, 0.5], [2.2, 2.0, 4.6], b.mat("#e04020")));
  b.register("yatai", b.box("yatai", [1.6, 2.0, 0.5], [-2.2, 1.0, 7.0], b.mat("#6a5030")));
  b.register("saisen", b.box("saisen", [1.0, 0.8, 0.6], [2.0, 0.4, 9.0], b.mat("#5a4028")));
  b.sign("ym-s", ["境内", "祭礼は　終了しました　お帰りください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0e0a10", fg: "#ffc880" });
  b.lamp("ym", [0, 3.4, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("ym", [0, 3.4, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ym-hito", [0.0, 0, 10.6], { ...fig, cloth: "#04020a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ym-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
