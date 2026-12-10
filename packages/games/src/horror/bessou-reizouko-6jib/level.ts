import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 別荘のキッチン（x=-3〜3, z=0〜11）。冷蔵庫 reizo、食卓 shokutaku、窓 mado3、ゴミ袋 gomi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403830");
  const wall = b.mat("#9c9078");
  const ceil = b.mat("#847860");
  b.room("bs", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#382c20"), { locked: true, interactive: false });
  b.register("reizo", b.box("reizo", [1.0, 2.0, 0.8], [-2.5, 1.0, 5], b.mat("#e8e8e0")));
  b.register("shokutaku", b.box("shokutaku", [1.6, 0.8, 1.0], [0.5, 0.4, 7], b.mat("#785838")));
  b.register("mado3", b.box("mado3", [0.05, 1.0, 1.4], [2.95, 1.5, 4], b.mat("#182028")));
  b.register("gomi", b.box("gomi", [0.7, 0.8, 0.7], [2.3, 0.4, 9], b.mat("#181818")));
  b.sign("bs-s", ["管理会社", "処分は朝までに"], [0.8, 0.4], [0, 2.1, 10.9], Math.PI, { bg: "#d8d0b8", fg: "#301808" });
  b.lamp("bs", [0, 2.4, 4], "#ffe0b8", 0.14, 6, true);
  b.lamp("bs", [0, 2.4, 8], "#ffd8a8", 0.12, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuma", [2.0, 0, 8.5], { ...fig, cloth: "#605848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shufu", [0, 0, 10.2], { ...fig, cloth: "#383030", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
