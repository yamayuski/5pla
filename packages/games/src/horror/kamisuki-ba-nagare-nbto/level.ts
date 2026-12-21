import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山里の紙漉き工房（x=-3〜3, z=0〜11）。漉き舟 sukibune, 簀桁 sukeda, 干し板 hoshi, 乾燥釜 kansou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7870");
  const wall = b.mat("#8a8880");
  const ceil = b.mat("#302e2a");
  b.room("kmn", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080808"), { locked: true, interactive: false });
  b.register("sukibune", b.box("sukibune", [1.6, 0.6, 1.0], [-1.8, 0.3, 3], b.mat("#7a8078")));
  b.register("sukeda", b.box("sukeda", [0.7, 0.06, 0.5], [2.4, 0.9, 4.8], b.mat("#a08860")));
  b.register("hoshi", b.box("hoshi", [0.1, 1.6, 1.4], [-2.9, 0.8, 7.5], b.mat("#a08c68")));
  b.register("kansou", b.box("kansou", [0.9, 1.0, 0.6], [2.3, 0.5, 9], b.mat("#706860")));
  b.sign("kmn-s", ["紙漉き場", "寒漉き　夜明けまで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#484840", fg: "#f4fcff" });
  b.lamp("kmn", [0, 2.5, 3.3], "#e8f0f8", 0.09, 6, true);
  b.lamp("kmn", [0, 2.5, 7.699999999999999], "#e8f0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kami-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#d8dce0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kami-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
