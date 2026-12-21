import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い家の台所（x=-3〜3, z=0〜11）。まな板 manaita, 土鍋 donabe, 七草籠 kago, 包丁立て houchou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a50");
  const wall = b.mat("#7a7a60");
  const ceil = b.mat("#2a2a1e");
  b.room("nk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("manaita", b.box("manaita", [0.9, 0.1, 0.5], [-1.8, 0.85, 3], b.mat("#c8a870")));
  b.register("donabe", b.box("donabe", [0.6, 0.4, 0.6], [2.4, 0.9, 4.8], b.mat("#403830")));
  b.register("kago", b.box("kago", [0.6, 0.4, 0.5], [-2.4, 0.9, 7.5], b.mat("#a08850")));
  b.register("houchou", b.box("houchou", [0.3, 0.4, 0.2], [2.6, 1.0, 9], b.mat("#a0a0a0")));
  b.sign("nk-s", ["台所", "七草　七種　揃い"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#484830", fg: "#f8f8d8" });
  b.lamp("nk", [0, 2.4, 3.3], "#f0f0c0", 0.09, 6, true);
  b.lamp("nk", [0, 2.4, 7.699999999999999], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nanakusa-oba", [1.6, 0, 8.8], { ...fig, cloth: "#1c1c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nanakusa-oba2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
