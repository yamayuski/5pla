import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 管理人室（x=-2.5〜2.5, z=0〜8）。モニター monitor, 鍵の保管箱 kagi, 来客名簿 meibo, 巡回記録 junkai, エントランスの戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#807868");
  const ceil = b.mat("#383428");
  b.room("kn", [0, 0, 4.0], 5, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [1.4, 0.8, 0.2], [0.0, 1.4, 1.8], b.mat("#101820")));
  b.register("kagi", b.box("kagi", [0.8, 1.2, 0.3], [-2.2, 0.9, 3.5], b.mat("#505048")));
  b.register("meibo", b.box("meibo", [0.5, 0.1, 0.4], [1.8, 0.9, 4.5], b.mat("#e0e0d0")));
  b.register("junkai", b.box("junkai", [0.5, 0.1, 0.4], [-1.5, 0.9, 6.5], b.mat("#d0c8b0")));
  b.sign("kn-s", ["管理人室", "本日　夜間　巡回　未実施"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#504838", fg: "#f0e8d0" });
  b.lamp("kn", [0, 2.4, 2.4], "#ffe8c0", 0.09, 6, true);
  b.lamp("kn", [0, 2.4, 5.6], "#ffe8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 6.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
