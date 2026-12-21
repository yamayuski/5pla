import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高速バスの車内（x=-1.5〜1.5, z=0〜12）。運転席 unten2、乗客名簿 jokyaku、車内モニター naimon、停車ボタン stopbtn、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c4c");
  const wall = b.mat("#505868");
  const ceil = b.mat("#282c3a");
  b.room("hb", [0, 0, 6.0], 3, 12, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0e18"), { locked: true, interactive: false });
  b.register("unten2", b.box("unten2", [0.9, 0.9, 0.9], [0.5, 0.45, 2], b.mat("#303040")));
  b.register("jokyaku", b.box("jokyaku", [0.4, 0.04, 0.3], [-1.2, 0.9, 3.5], b.mat("#e0e0d0")));
  b.register("naimon", b.box("naimon", [0.7, 0.4, 0.1], [0, 2.0, 5], b.mat("#102030")));
  b.register("stopbtn", b.box("stopbtn", [0.2, 0.1, 0.1], [1.4, 1.3, 8], b.mat("#d03020")));
  b.sign("hb-s", ["お客様へ", "次の休憩は　三十分後"], [0.7, 0.4], [0, 1.9, 11.9], Math.PI, { bg: "#102040", fg: "#e0f0ff" });
  b.lamp("hb", [0, 2.0, 4], "#a8b8d8", 0.08, 5, true);
  b.lamp("hb", [0, 2.0, 9], "#a0b0d0", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jokyaku1", [1.0, 0, 9.6], { ...fig, cloth: "#202430", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jokyaku2b", [0, 0, 11.0], { ...fig, cloth: "#0c0e18", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
