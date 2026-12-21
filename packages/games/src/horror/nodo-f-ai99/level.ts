import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の農道のバス停と待合小屋（x=-2〜2, z=0〜12）。時刻表 jikoku, ベンチ bench, 古い自販機 jihan, 畦の標識 hyoshiki, 国道への道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a50");
  const wall = b.mat("#3a4a34");
  const ceil = b.mat("#0a1008");
  b.room("nb", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [0.8, 1.0, 0.1], [-1.9, 1.5, 3.0], b.mat("#d8d0b0")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [1.0, 0.25, 5.0], b.mat("#7a6a48")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.7], [-1.5, 0.9, 7.8], b.mat("#3060a0")));
  b.register("hyoshiki", b.box("hyoshiki", [0.1, 1.4, 0.1], [1.8, 0.7, 10.0], b.mat("#a09060")));
  b.sign("nb-s", ["バス停", "最終　二十三時　以降は　運行しません"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a1008", fg: "#d8f0b0" });
  b.lamp("nb", [0, 2.8, 3.5999999999999996], "#d8f0b0", 0.09, 6, true);
  b.lamp("nb", [0, 2.8, 8.399999999999999], "#d8f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nb-hito", [0.0, 0, 10.6], { ...fig, cloth: "#030502", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
