import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 石切場の底の作業道（x=-4〜4, z=0〜16）。ダイナマイト箱 bako, 避難小屋 koya, 岩の割れ目 wareme, 重機 juuki, 出口の坑道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#808078");
  const ceil = b.mat("#3a3a34");
  b.room("ik", [0, 0, 8.0], 8, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("bako", b.box("bako", [0.6, 0.4, 0.4], [-2.5, 0.2, 3], b.mat("#a04020")));
  b.register("koya", b.box("koya", [1.6, 1.8, 1.4], [3.0, 0.9, 6], b.mat("#7a7a6a")));
  b.register("wareme", b.box("wareme", [0.8, 3.0, 0.4], [-3.5, 1.5, 9], b.mat("#18181a")));
  b.register("juuki", b.box("juuki", [1.6, 1.4, 2.4], [2.5, 0.7, 12.5], b.mat("#c0a020")));
  b.sign("ik-s", ["石切場", "発破予定　あと　30分　（作業員は　退避）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#585850", fg: "#f0f0e0" });
  b.lamp("ik", [0, 4.8, 4.8], "#d8e0e8", 0.09, 6, true);
  b.lamp("ik", [0, 4.8, 11.2], "#d8e0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ik-hito", [0.0, 0, 14.5], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ik-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
