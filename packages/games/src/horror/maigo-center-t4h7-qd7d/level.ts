import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** モール三階の迷子センター（x=-3〜3, z=0〜10）。放送卓 houso, おもちゃ箱 omocha, 預かりノート note, 小さな椅子 isu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b898");
  const wall = b.mat("#d8c8a8");
  const ceil = b.mat("#807060");
  b.room("mg", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("houso", b.box("houso", [1.2, 0.9, 0.6], [-2.2, 0.45, 2.5], b.mat("#605848")));
  b.register("omocha", b.box("omocha", [0.9, 0.5, 0.6], [2.2, 0.25, 4.5], b.mat("#c05040")));
  b.register("note", b.box("note", [0.4, 0.05, 0.3], [0.0, 0.9, 6.5], b.mat("#e8e0c8")));
  b.register("isu", b.box("isu", [0.5, 0.4, 0.5], [-2.3, 0.2, 8.5], b.mat("#4070b0")));
  b.sign("mg-s", ["迷子センター", "お子様をお預かりしています　保護者の方は　お申し出ください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a04040", fg: "#fff8e0" });
  b.lamp("mg", [0, 2.4, 3.0], "#fff0c8", 0.09, 6, true);
  b.lamp("mg", [0, 2.4, 7.0], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mg-ko", [0.0, 0, 8.8], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mg-ko2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
