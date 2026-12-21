import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 木造校舎の宿直室と廊下（x=-1.5〜1.5, z=0〜14）。宿直日誌 nisshi, 掛け時計 tokei, 傘立て kasatate, 理科室の戸 rika, 昇降口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#3a2a1a");
  b.room("kk", [0, 0, 7.0], 3, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("nisshi", b.box("nisshi", [0.6, 0.1, 0.4], [-1.0, 0.9, 3], b.mat("#403020")));
  b.register("tokei", b.box("tokei", [0.1, 0.5, 0.5], [1.45, 2.0, 5], b.mat("#e0d8b0")));
  b.register("kasatate", b.box("kasatate", [0.5, 0.8, 0.4], [-1.2, 0.4, 8], b.mat("#505850")));
  b.register("rika", b.box("rika", [0.1, 2.0, 1.0], [1.45, 1.0, 10], b.mat("#4a3a28")));
  b.sign("kk-s", ["宿直室", "午後十時　見回り　異常なし"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#483820", fg: "#f0e0b0" });
  b.lamp("kk", [0, 2.8, 4.2], "#e8d8a0", 0.09, 6, true);
  b.lamp("kk", [0, 2.8, 9.799999999999999], "#e8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 12.6], { ...fig, cloth: "#060604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
