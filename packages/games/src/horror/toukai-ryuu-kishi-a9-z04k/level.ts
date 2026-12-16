import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川岸の灯籠流し会場（x=-3〜3, z=0〜11）。灯籠 toro, 受付テント tento, 提灯 chochin, 供物台 kumotsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#202830");
  const wall = b.mat("#303840");
  const ceil = b.mat("#10181e");
  b.room("tr", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("toro", b.box("toro", [0.6, 0.4, 0.6], [-1.8, 0.2, 3], b.mat("#e0d0a0")));
  b.register("tento", b.box("tento", [1.8, 1.8, 1.4], [2.2, 0.9, 5], b.mat("#c0c0c0")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-2.4, 1.8, 7], b.mat("#d04030")));
  b.register("kumotsu", b.box("kumotsu", [1.2, 0.6, 0.8], [2.2, 0.3, 9], b.mat("#806040")));
  b.sign("tr-s", ["灯籠流し会場", "お名前を　お書きください　（流した灯籠は　戻りません）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#202830", fg: "#ffd8a0" });
  b.lamp("tr", [0, 2.8, 3.3], "#ffa860", 0.09, 6, true);
  b.lamp("tr", [0, 2.8, 7.699999999999999], "#ffa860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tr-hito", [0.0, 0, 9.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tr-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
