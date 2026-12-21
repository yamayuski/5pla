import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 車庫のバス車内（x=-1.5〜1.5, z=0〜16）。降車ボタン button, 運転席 driver, 料金箱 ryoukin, 吊り革 tsurikawa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a4a");
  const wall = b.mat("#5a5a5a");
  const ceil = b.mat("#1c1c1c");
  b.room("sb", [0, 0, 8.0], 4, 16, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("button", b.box("button", [0.1, 0.1, 0.1], [-1.9, 1.4, 3.5], b.mat("#d02020")));
  b.register("driver", b.box("driver", [0.7, 1.0, 0.7], [1.0, 0.5, 1.5], b.mat("#404848")));
  b.register("ryoukin", b.box("ryoukin", [0.3, 0.5, 0.3], [1.7, 0.9, 6], b.mat("#909090")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.4, 0.1], [-0.2, 2.0, 9.5], b.mat("#c0c0c0")));
  b.sign("sb-s", ["車内案内", "次は　あなたの家"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#2c2c2c", fg: "#fff4c0" });
  b.lamp("sb", [0, 2.1999999999999997, 4.8], "#fff0b0", 0.09, 6, true);
  b.lamp("sb", [0, 2.1999999999999997, 11.2], "#fff0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bus-hito", [0.9, 0, 12.4], { ...fig, cloth: "#0c0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bus-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
