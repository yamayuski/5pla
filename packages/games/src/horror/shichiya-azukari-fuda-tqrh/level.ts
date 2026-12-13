import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 質屋の店内（x=-3〜3, z=0〜10）。帳簿 chobo, 懐中時計 tokei, 指輪 yubiwa, 預かり札 fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a46");
  const ceil = b.mat("#2a2018");
  b.room("sy", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("chobo", b.box("chobo", [0.5, 0.08, 0.35], [-1.8, 0.9, 3], b.mat("#403020")));
  b.register("tokei", b.box("tokei", [0.2, 0.05, 0.2], [2.3, 1.0, 4.8], b.mat("#c8b070")));
  b.register("yubiwa", b.box("yubiwa", [0.1, 0.05, 0.1], [-2.5, 1.0, 6.5], b.mat("#e0c060")));
  b.register("fuda", b.box("fuda", [0.3, 0.4, 0.05], [2.9, 1.5, 8.5], b.mat("#d8d0b0")));
  b.sign("sy-s", ["質屋", "質　流れ品　三ヶ月"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#3c2c1c", fg: "#f4e8c8" });
  b.lamp("sy", [0, 2.4, 3.0], "#f0d8a8", 0.09, 6, true);
  b.lamp("sy", [0, 2.4, 7.0], "#f0d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shichi-hito", [-1.6, 0, 7.6], { ...fig, cloth: "#18120c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shichi-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
