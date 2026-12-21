import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ラジオ局のスタジオ（x=-2.5〜2.5, z=0〜10）。マイク mic, 進行表 shinkou, ミキサー mixer, ON AIR 灯 onair, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#282430");
  const wall = b.mat("#483c50");
  const ceil = b.mat("#38303c");
  b.room("rb", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141018"), { locked: true, interactive: false });
  b.register("mic", b.cylinder("mic", 0.08, 0.5, [0, 1.2, 4], b.mat("#202020")));
  b.register("shinkou", b.box("shinkou", [0.5, 0.05, 0.4], [-0.8, 0.95, 4], b.mat("#f0f0e8")));
  b.register("mixer", b.box("mixer", [1.2, 0.2, 0.6], [1.4, 0.9, 5], b.mat("#383840")));
  b.register("onair", b.box("onair", [0.5, 0.2, 0.1], [0, 2.2, 9.85], b.mat("#e01010")));
  b.sign("rb-s", ["ON AIR", "入室禁止"], [0.6, 0.3], [0, 1.9, 9.9], Math.PI, { bg: "#a00808", fg: "#ffffff" });
  b.lamp("rb", [0, 2.4, 3], "#e8d8f0", 0.1, 5, true);
  b.lamp("rb", [0, 2.4, 7], "#e0d0e8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gesuto", [1.8, 0, 7.5], { ...fig, cloth: "#201828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nankai", [0, 0, 9.0], { ...fig, cloth: "#100810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
