import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店した精肉店の作業場と冷蔵庫（x=-2〜2, z=0〜10）。冷蔵庫 reizoko, 肉切り台 kiridai, 秤 hakari, 包丁掛け hocho, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b8b0");
  const wall = b.mat("#8a8a84");
  const ceil = b.mat("#202020");
  b.room("sk", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("reizoko", b.box("reizoko", [1.2, 2.0, 0.8], [-1.3, 1.0, 2.4], b.mat("#d8e0e0")));
  b.register("kiridai", b.box("kiridai", [1.2, 0.9, 0.8], [1.2, 0.45, 4.4], b.mat("#b09070")));
  b.register("hakari", b.box("hakari", [0.4, 0.4, 0.4], [-1.5, 0.9, 6.4], b.mat("#c0c0c0")));
  b.register("hocho", b.box("hocho", [1.0, 0.4, 0.1], [1.9, 1.6, 8.2], b.mat("#a0a0a8")));
  b.sign("sk-s", ["作業場", "衛生のため　作業中は　手を　洗うこと"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#202020", fg: "#e8f0f0" });
  b.lamp("sk", [0, 2.4, 3.0], "#e8f0f0", 0.09, 6, true);
  b.lamp("sk", [0, 2.4, 7.0], "#e8f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#040404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
