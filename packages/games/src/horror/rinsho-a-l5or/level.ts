import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院の臨床検査室（x=-2〜2, z=0〜10）。搬送ポスト post, 遠心機 enshin, 検体ラック rack, 受付票 uketsuke, 廊下への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8e0e0");
  const wall = b.mat("#b8c4c4");
  const ceil = b.mat("#363e40");
  b.room("rs", [0, 0, 5.0], 4, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020404"), { locked: true, interactive: false });
  b.register("post", b.box("post", [0.5, 0.6, 0.4], [-1.6, 1.0, 2.6], b.mat("#a0a8a8")));
  b.register("enshin", b.box("enshin", [0.7, 0.5, 0.7], [1.5, 0.8, 4.2], b.mat("#c0c8c8")));
  b.register("rack", b.box("rack", [1.0, 1.2, 0.4], [-1.6, 0.6, 6.2], b.mat("#8a9898")));
  b.register("uketsuke", b.box("uketsuke", [0.5, 0.7, 0.1], [1.9, 1.4, 8.0], b.mat("#e8e8d8")));
  b.sign("rs-s", ["検査室", "夜間　緊急検体のみ　受付"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#363e40", fg: "#f0fffa" });
  b.lamp("rs", [0, 2.5, 3.0], "#f0fffa", 0.09, 6, true);
  b.lamp("rs", [0, 2.5, 7.0], "#f0fffa", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rs-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rs-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
