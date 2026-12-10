import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院の夜間受付ロビー（x=-3.5〜3.5, z=0〜12）。受付簿 uketsuke, 番号表示 bangou, 自動ドア jidou, 待合の長椅子 isu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7c8c88");
  const wall = b.mat("#b8c8c4");
  const ceil = b.mat("#d0dcd8");
  b.room("yu", [0, 0, 6.0], 7, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#40504c"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.6, 1.0, 0.6], [0, 0.5, 3.5], b.mat("#d8e0dc")));
  b.register("bangou", b.box("bangou", [1.0, 0.4, 0.1], [0, 2.3, 11.85], b.mat("#e02010")));
  b.register("jidou", b.box("jidou", [2.0, 2.2, 0.1], [-3.0, 1.1, 8], b.mat("#a0b8c0")));
  b.register("isu", b.box("isu", [2.0, 0.5, 0.5], [2.5, 0.25, 7], b.mat("#3a5870")));
  b.sign("yu-s", ["夜間・救急受付", "診察券を　ご提示ください"], [0.9, 0.5], [0, 2.1, 11.9], Math.PI, { bg: "#206060", fg: "#ffffff" });
  b.lamp("yu", [0, 2.6, 4], "#e8f4f0", 0.14, 7, true);
  b.lamp("yu", [0, 2.6, 9], "#e0f0ec", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja", [2.5, 0, 9], { ...fig, cloth: "#506058", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nurse", [0, 0, 11.0], { ...fig, cloth: "#d0d8d4", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
