import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 潜水艦の艦内（x=-3〜3, z=0〜14）。深度計 shindo, バルブ valve, 魚雷発射管 gyorai, 艦長日誌 kanchou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485048");
  const wall = b.mat("#687068");
  const ceil = b.mat("#242824");
  b.room("sn", [0, 0, 7.0], 6, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("shindo", b.box("shindo", [0.5, 0.5, 0.1], [-2.9, 1.5, 3], b.mat("#d0d0c0")));
  b.register("valve", b.box("valve", [0.4, 0.4, 0.2], [2.8, 1.4, 5], b.mat("#806040")));
  b.register("gyorai", b.box("gyorai", [0.6, 0.6, 2.0], [-2.3, 0.5, 8], b.mat("#586058")));
  b.register("kanchou", b.box("kanchou", [0.4, 0.05, 0.3], [2.5, 0.95, 10], b.mat("#e0d8c0")));
  b.sign("sn-s", ["艦内", "記念艦　夜間点検"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#506048", fg: "#f0fff0" });
  b.lamp("sn", [0, 2.1999999999999997, 4.2], "#c0e0b0", 0.09, 6, true);
  b.lamp("sn", [0, 2.1999999999999997, 9.799999999999999], "#c0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("suihei", [1.7, 0, 11], { ...fig, cloth: "#303830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("suihei2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
