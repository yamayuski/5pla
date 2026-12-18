import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 警察署地下の証拠保管室（x=-2.5〜2.5, z=0〜12）。証拠棚 tana, 受払簿 ukebarai, 冷蔵保管庫 reizou, 蛍光灯の点検盤 tenken, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686c68");
  const wall = b.mat("#787c78");
  const ceil = b.mat("#282c28");
  b.room("km", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [0.6, 2.0, 2.4], [-2.1, 1.0, 3.5], b.mat("#707470")));
  b.register("ukebarai", b.box("ukebarai", [0.8, 0.1, 0.5], [1.6, 0.9, 5], b.mat("#c8c8b8")));
  b.register("reizou", b.box("reizou", [0.9, 1.8, 0.8], [-2.0, 0.9, 8], b.mat("#a0a8a8")));
  b.register("tenken", b.box("tenken", [0.6, 0.8, 0.2], [2.3, 1.4, 9.5], b.mat("#484848")));
  b.sign("km-s", ["保管室", "証拠品は　開封するな　欠番を　探すな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303430", fg: "#e8f0e8" });
  b.lamp("km", [0, 2.5999999999999996, 3.5999999999999996], "#e8f0e8", 0.09, 6, true);
  b.lamp("km", [0, 2.5999999999999996, 8.399999999999999], "#e8f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
