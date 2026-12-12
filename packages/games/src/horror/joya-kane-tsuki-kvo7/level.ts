import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 寺の鐘楼の下の控え間（x=-3〜3, z=0〜12）。撞木 shumoku, 数取り珠 juzu, 甘酒の釜 amazake2, 香炉 kouro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4038");
  const wall = b.mat("#5e5244");
  const ceil = b.mat("#241c14");
  b.room("jk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("shumoku", b.box("shumoku", [0.3, 0.3, 2.4], [-2.5, 1.2, 4], b.mat("#6a5030")));
  b.register("juzu", b.box("juzu", [0.3, 0.3, 0.1], [2.6, 1.2, 5], b.mat("#a08040")));
  b.register("amazake2", b.box("amazake2", [0.7, 0.6, 0.7], [-2.3, 0.3, 8], b.mat("#808078")));
  b.register("kouro", b.box("kouro", [0.4, 0.4, 0.4], [2.5, 0.4, 9.5], b.mat("#a0803a")));
  b.sign("jk-s", ["控え間", "百八つ　あと七つ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503820", fg: "#ffe8c8" });
  b.lamp("jk", [0, 2.8, 3.5999999999999996], "#ffd098", 0.09, 6, true);
  b.lamp("jk", [0, 2.8, 8.399999999999999], "#ffd098", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kane-hito", [1.6, 0, 9.6], { ...fig, cloth: "#181414", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kane-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
