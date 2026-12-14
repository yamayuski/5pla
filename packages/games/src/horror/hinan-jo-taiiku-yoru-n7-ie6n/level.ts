import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 台風の夜の公民館の避難所（x=-3〜3, z=0〜12）。毛布の列 moufu, 名簿 meibo, 懐中ラジオ radio, 非常灯 hijo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a7a");
  const wall = b.mat("#9a9a8a");
  const ceil = b.mat("#484840");
  b.room("hn", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060605"), { locked: true, interactive: false });
  b.register("moufu", b.box("moufu", [2.0, 0.2, 3.0], [-1.2, 0.1, 5], b.mat("#6a5a48")));
  b.register("meibo", b.box("meibo", [0.4, 0.03, 0.3], [2.3, 0.9, 2.5], b.mat("#f0f0e0")));
  b.register("radio", b.box("radio", [0.3, 0.2, 0.1], [2.3, 0.5, 5], b.mat("#404040")));
  b.register("hijo", b.box("hijo", [0.3, 0.2, 0.1], [0, 2.6, 11.8], b.mat("#40ff60")));
  b.sign("hn-s", ["避難所", "避難者　三十名　（点呼中）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a6a58", fg: "#f8ffd8" });
  b.lamp("hn", [0, 2.8, 3.5999999999999996], "#fff0b0", 0.09, 6, true);
  b.lamp("hn", [0, 2.8, 8.399999999999999], "#fff0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hn-hito", [1.8, 0, 9.6], { ...fig, cloth: "#12120c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
