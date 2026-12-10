import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貨物ヤードの入換小屋（x=-2.5〜2.5, z=0〜11）。編成表 hensei、無線機 radio2、転轍機のレバー lever、窓 mado5、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c3c38");
  const wall = b.mat("#6a6a62");
  const ceil = b.mat("#4a4a44");
  b.room("ky2", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#222220"), { locked: true, interactive: false });
  b.register("hensei", b.box("hensei", [0.9, 0.6, 0.05], [-2.45, 1.5, 3.5], b.mat("#e0e0d0")));
  b.register("radio2", b.box("radio2", [0.4, 0.3, 0.3], [-2.0, 0.95, 6], b.mat("#303830")));
  b.register("lever", b.box("lever", [0.1, 1.2, 0.1], [1.8, 0.6, 5], b.mat("#c83020")));
  b.register("mado5", b.box("mado5", [0.05, 1.0, 2.0], [2.45, 1.6, 8], b.mat("#182028")));
  b.sign("ky2-s", ["入換作業中", "立入禁止"], [0.8, 0.4], [0, 2.2, 10.9], Math.PI, { bg: "#c8a020", fg: "#101010" });
  b.lamp("ky2", [0, 2.4, 4], "#e8e8d8", 0.16, 6, true);
  b.lamp("ky2", [0, 2.4, 8], "#e0e0d0", 0.14, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("irekae", [2.0, 0, 7.5], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kasha", [0, 0, 10.0], { ...fig, cloth: "#181c20", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
