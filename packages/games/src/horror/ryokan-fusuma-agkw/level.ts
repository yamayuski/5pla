import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の奥の間（x=-3〜3, z=0〜11）。襖 fusuma, 宿帳 yadochou, 行灯 andon2, 床の間の掛軸 kakejiku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7048");
  const wall = b.mat("#c8b890");
  const ceil = b.mat("#d8cca8");
  b.room("rf", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#483820"), { locked: true, interactive: false });
  b.register("fusuma", b.box("fusuma", [0.1, 1.8, 1.8], [2.95, 0.9, 6], b.mat("#e8e0c8")));
  b.register("yadochou", b.box("yadochou", [0.5, 0.05, 0.4], [0, 0.4, 3.5], b.mat("#e8d8b0")));
  b.register("andon2", b.box("andon2", [0.3, 0.6, 0.3], [-2.4, 0.3, 5], b.mat("#e8c878")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.4, 0.05], [0, 1.5, 10.85], b.mat("#d8c898")));
  b.sign("rf-s", ["お客様の　お部屋", "おやすみなさいませ"], [0.8, 0.4], [0, 2.1, 10.9], Math.PI, { bg: "#583018", fg: "#f0e0b8" });
  b.lamp("rf", [0, 2.3, 4], "#f0c880", 0.12, 6, true);
  b.lamp("rf", [0, 2.3, 8], "#e8c078", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onna", [-2.2, 0, 8.5], { ...fig, cloth: "#483828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku5", [0, 0, 9.8], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
