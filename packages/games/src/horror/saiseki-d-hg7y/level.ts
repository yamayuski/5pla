import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 採石場の退避所と切羽（x=-3〜3, z=0〜13）。サイレン siren, 避難ヘルメット helmet, 火薬庫 kayaku, 点呼板 tenko, 退避所の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908878");
  const wall = b.mat("#585040");
  const ceil = b.mat("#08080a");
  b.room("sk", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("siren", b.box("siren", [0.5, 1.6, 0.5], [-2.2, 0.8, 2.8], b.mat("#c04020")));
  b.register("helmet", b.box("helmet", [0.5, 0.3, 0.5], [2.0, 0.15, 4.8], b.mat("#e0c020")));
  b.register("kayaku", b.box("kayaku", [1.6, 1.2, 1.2], [-2.0, 0.6, 7.6], b.mat("#505040")));
  b.register("tenko", b.box("tenko", [1.2, 1.0, 0.1], [2.2, 1.2, 9.8], b.mat("#d0d0c0")));
  b.sign("sk-s", ["退避所", "発破　前　点呼　全員　揃っ　て　い　ます　か"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#08080a", fg: "#ffd8a0" });
  b.lamp("sk", [0, 3.0, 3.9], "#ffd8a0", 0.09, 6, true);
  b.lamp("sk", [0, 3.0, 9.1], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 11.4], { ...fig, cloth: "#020200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
