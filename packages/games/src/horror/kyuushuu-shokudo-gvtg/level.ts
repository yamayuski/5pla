import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 社員食堂（x=-3.5〜3.5, z=0〜12）。配膳ライン line, 食券機 kenbaiki, トレイ返却口 henkyaku, 献立表 kondate, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8c80");
  const wall = b.mat("#c4c8bc");
  const ceil = b.mat("#d8dccc");
  b.room("ks3", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#505448"), { locked: true, interactive: false });
  b.register("line", b.box("line", [3.0, 0.9, 0.7], [-2.2, 0.45, 5], b.mat("#b8c0b8")));
  b.register("kenbaiki", b.box("kenbaiki", [0.6, 1.4, 0.4], [3.1, 0.7, 4], b.mat("#c8c8c0")));
  b.register("henkyaku", b.box("henkyaku", [1.2, 1.0, 0.5], [2.8, 0.5, 8], b.mat("#8a9088")));
  b.register("kondate", b.box("kondate", [1.2, 0.8, 0.05], [0, 1.8, 11.9], b.mat("#f0f0e0")));
  b.sign("ks3-s", ["残さず　食べましょう", "トレイは　返却口へ"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#e0e8d0", fg: "#304020" });
  b.lamp("ks3", [0, 2.7, 4], "#f0f0e0", 0.14, 7, true);
  b.lamp("ks3", [0, 2.7, 9], "#e8e8d8", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shain", [2.4, 0, 9.5], { ...fig, cloth: "#58605a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chourishi", [0, 0, 10.8], { ...fig, cloth: "#1c201c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
