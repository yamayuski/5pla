import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 終バスの車内（x=-1.4〜1.4, z=0〜11）。降車ボタン botan, 運賃表示 unchin, 吊り革 tsurikawa, 後部ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7060");
  const wall = b.mat("#8a9080");
  const ceil = b.mat("#1a1c18");
  b.room("bs", [0, 0, 5.5], 3, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("botan", b.box("botan", [0.2, 0.3, 0.1], [1.3, 1.3, 3.0], b.mat("#c04030")));
  b.register("unchin", b.box("unchin", [0.9, 0.3, 0.1], [0.0, 2.0, 9.6], b.mat("#202820")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.1, 2.4], [-1.0, 1.8, 5.6], b.mat("#c8c8b8")));
  b.register("mirror", b.box("mirror", [0.5, 0.3, 0.05], [0.0, 1.9, 10.5], b.mat("#a8b0b0")));
  b.sign("bs-s", ["次は　終点", "降り忘れに　ご注意ください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#1a1c18", fg: "#d8e8c0" });
  b.lamp("bs", [0, 2.1999999999999997, 3.3], "#d8e8c0", 0.09, 6, true);
  b.lamp("bs", [0, 2.1999999999999997, 7.699999999999999], "#d8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-hito", [0.0, 0, 10.2], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
