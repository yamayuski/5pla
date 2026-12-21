import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下歩道（x=-2〜2, z=0〜13）。案内図 zu, 点字ブロックの分岐 tenji, 自動販売機 jihan, 音響信号の柱 onkyo, 地上への階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a8a0");
  const wall = b.mat("#888880");
  const ceil = b.mat("#2a2a28");
  b.room("tj", [0, 0, 6.5], 4, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("zu", b.box("zu", [0.9, 1.2, 0.1], [-1.9, 1.4, 2.6], b.mat("#2060a0")));
  b.register("tenji", b.box("tenji", [0.8, 0.04, 2.0], [0.0, 0.02, 6.0], b.mat("#e8c820")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.7], [1.5, 0.9, 8.0], b.mat("#3050a0")));
  b.register("onkyo", b.box("onkyo", [0.2, 1.8, 0.2], [-1.7, 0.9, 10.0], b.mat("#707070")));
  b.sign("tj-s", ["地下歩道", "地上へは　突き当たりを　右へ"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2a2a28", fg: "#f0ffd0" });
  b.lamp("tj", [0, 2.5999999999999996, 3.9], "#f0ffd0", 0.09, 6, true);
  b.lamp("tj", [0, 2.5999999999999996, 9.1], "#f0ffd0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tj-hito", [0.0, 0, 11.2], { ...fig, cloth: "#030303", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tj-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
