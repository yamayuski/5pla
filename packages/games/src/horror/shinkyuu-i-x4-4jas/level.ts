import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鍼灸院の施術室（x=-3〜3, z=0〜10）。施術ベッド bed, 鍼の消毒器 shoudoku, 経穴の人体図 zu, 艾の香炉 kouro, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09880");
  const wall = b.mat("#b0a890");
  const ceil = b.mat("#4a4030");
  b.room("sn", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.0, 0.6, 2.0], [-1.8, 0.3, 3.5], b.mat("#c8c0a8")));
  b.register("shoudoku", b.box("shoudoku", [0.6, 0.9, 0.5], [2.4, 0.45, 4], b.mat("#b0b8b8")));
  b.register("zu", b.box("zu", [1.0, 1.4, 0.1], [0, 1.6, 0.15], b.mat("#d8d0a8")));
  b.register("kouro", b.box("kouro", [0.4, 0.3, 0.4], [2.3, 0.9, 7], b.mat("#605040")));
  b.sign("sn-s", ["施術室", "お灸の火は　必ず　消してお帰りください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#483a28", fg: "#f8ecc8" });
  b.lamp("sn", [0, 2.5999999999999996, 3.0], "#f0e0c0", 0.09, 6, true);
  b.lamp("sn", [0, 2.5999999999999996, 7.0], "#f0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
