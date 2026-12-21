import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 法務局の閲覧室（x=-3〜3, z=0〜12）。登記簿棚 touki, 閲覧机 etsuran, 複写機 fukusha, 受付票 uketsuke2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a898");
  const wall = b.mat("#c8c8b8");
  const ceil = b.mat("#707060");
  b.room("tk", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1c14"), { locked: true, interactive: false });
  b.register("touki", b.box("touki", [1.6, 1.8, 0.4], [-2.4, 0.9, 3.5], b.mat("#807860")));
  b.register("etsuran", b.box("etsuran", [1.2, 0.8, 0.7], [2.0, 0.4, 5], b.mat("#706850")));
  b.register("fukusha", b.box("fukusha", [0.8, 1.0, 0.7], [-2.4, 0.5, 8], b.mat("#a0a098")));
  b.register("uketsuke2", b.box("uketsuke2", [0.4, 0.05, 0.3], [2.5, 0.9, 9.5], b.mat("#f0e8d0")));
  b.sign("tk-s", ["閲覧室", "閲覧時間　終了"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#707050", fg: "#ffffff" });
  b.lamp("tk", [0, 2.6999999999999997, 3.5999999999999996], "#f0f0d0", 0.09, 6, true);
  b.lamp("tk", [0, 2.6999999999999997, 8.399999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kakari-h", [1.6, 0, 9.8], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kakari-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
