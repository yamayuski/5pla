import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ダンススタジオ（x=-4〜4, z=0〜12）。バーレッスン用の手すり barre, 音響機器 audio, 脱ぎ捨てた靴 shoes, 壁一面の鏡 mirror, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a70");
  const wall = b.mat("#6a5a50");
  const ceil = b.mat("#2e2620");
  b.room("kj", [0, 0, 6.0], 8, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("barre", b.box("barre", [4.0, 0.1, 0.1], [-3.6, 1.0, 4], b.mat("#a08060")));
  b.register("audio", b.box("audio", [0.8, 0.5, 0.5], [3.2, 0.25, 3], b.mat("#2a2a2a")));
  b.register("shoes", b.box("shoes", [0.4, 0.15, 0.3], [-2.0, 0.08, 7], b.mat("#c04070")));
  b.register("mirror", b.box("mirror", [5.0, 2.4, 0.1], [0, 1.2, 11.9], b.mat("#506070")));
  b.sign("kj-s", ["スタジオ", "鏡の前では　振りを　揃えて"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2e2620", fg: "#f8e8d8" });
  b.lamp("kj", [0, 2.8, 3.5999999999999996], "#f8e8d8", 0.09, 6, true);
  b.lamp("kj", [0, 2.8, 8.399999999999999], "#f8e8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
