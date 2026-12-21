import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ガソリンスタンドの事務所（x=-2.5〜2.5, z=0〜11）。給油機モニター pump2、監視画面 cam、タイヤ棚 tire、洗車機の鍵 key2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3c40");
  const wall = b.mat("#7a8088");
  const ceil = b.mat("#505458");
  b.room("gs", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282c30"), { locked: true, interactive: false });
  b.register("pump2", b.box("pump2", [0.7, 1.4, 0.5], [-2.1, 0.7, 3.5], b.mat("#a03030")));
  b.register("cam", b.box("cam", [0.8, 0.6, 0.15], [2.4, 1.6, 6], b.mat("#101418")));
  b.register("tire", b.cylinder("tire", 0.5, 0.35, [-2.0, 0.3, 8], b.mat("#181818")));
  b.register("key2", b.box("key2", [0.3, 0.3, 0.05], [0, 1.3, 10.9], b.mat("#c8b030")));
  b.sign("gs-s", ["24時間", "セルフ給油"], [0.8, 0.4], [0, 2.2, 10.8], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("gs", [0, 2.4, 4], "#e8f0ff", 0.25, 7, true);
  b.lamp("gs", [0, 2.4, 8], "#e0e8f8", 0.22, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu", [1.6, 0, 8], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kuruma", [0, 0, 10.0], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
