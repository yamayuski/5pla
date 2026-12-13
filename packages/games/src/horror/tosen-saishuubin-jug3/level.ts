import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川を渡る小さな渡し舟の船室（x=-3〜3, z=0〜12）。舵 kaji, 乗船名簿 meibo, 提灯 chochin, 浮き輪 ukiwa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4a58");
  const wall = b.mat("#506070");
  const ceil = b.mat("#1c242c");
  b.room("ts", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050a10"), { locked: true, interactive: false });
  b.register("kaji", b.box("kaji", [0.3, 1.0, 0.3], [-2.4, 0.5, 3], b.mat("#604830")));
  b.register("meibo", b.box("meibo", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-2.5, 1.6, 7.5], b.mat("#d04030")));
  b.register("ukiwa", b.box("ukiwa", [0.6, 0.6, 0.2], [2.6, 1.3, 9], b.mat("#e0e0e0")));
  b.sign("ts-s", ["渡船", "最終便　乗船定員　四名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#284058", fg: "#e0f0ff" });
  b.lamp("ts", [0, 2.4, 3.5999999999999996], "#a0c8f0", 0.09, 6, true);
  b.lamp("ts", [0, 2.4, 8.399999999999999], "#a0c8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tosen-kyaku", [1.6, 0, 9.6], { ...fig, cloth: "#1c2430", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tosen-kyaku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
