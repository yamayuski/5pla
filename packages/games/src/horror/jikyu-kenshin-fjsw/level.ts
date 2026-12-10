import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 簡易郵便局（x=-2.5〜2.5, z=0〜11）。貯金端末 tanmatsu、通帳棚 tsucho、窓口 madoguchi3、ポスト投函口 post、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4838");
  const wall = b.mat("#b8b098");
  const ceil = b.mat("#d0c8b0");
  b.room("yk", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302c20"), { locked: true, interactive: false });
  b.register("tanmatsu", b.box("tanmatsu", [0.8, 1.4, 0.5], [-2.0, 0.7, 4], b.mat("#586068")));
  b.register("tsucho", b.box("tsucho", [1.2, 1.8, 0.4], [2.2, 0.9, 6], b.mat("#786848")));
  b.register("madoguchi3", b.box("madoguchi3", [1.4, 1.0, 0.5], [-1.2, 0.5, 8.5], b.mat("#a09070")));
  b.register("post", b.box("post", [0.5, 0.8, 0.3], [2.2, 0.9, 10], b.mat("#b82828")));
  b.sign("yk-s", ["本日の営業は", "終了しました"], [0.8, 0.4], [0, 2.2, 10.9], Math.PI, { bg: "#d8d0b8", fg: "#201808" });
  b.lamp("yk", [0, 2.4, 4], "#f0e8d0", 0.16, 6, true);
  b.lamp("yk", [0, 2.4, 8], "#e8e0c8", 0.14, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obaa2", [2.0, 0, 8], { ...fig, cloth: "#605850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyokucho", [0, 0, 10.2], { ...fig, cloth: "#303038", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
