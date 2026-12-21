import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 時計台の機械室（x=-3〜3, z=0〜10）。大歯車 haguruma, 振り子 furiko, 文字盤の裏 jibanura, 梯子 hashigo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4036");
  const wall = b.mat("#5a5046");
  const ceil = b.mat("#2a2420");
  b.room("tk", [0, 0, 5.0], 6, 10, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("haguruma", b.box("haguruma", [1.6, 1.6, 0.3], [-2.0, 1.2, 3], b.mat("#806040")));
  b.register("furiko", b.box("furiko", [0.2, 2.0, 0.2], [0.5, 1.0, 5], b.mat("#a08040")));
  b.register("jibanura", b.box("jibanura", [2.0, 2.0, 0.1], [2.5, 1.6, 7], b.mat("#c8c0a0")));
  b.register("hashigo", b.box("hashigo", [0.6, 2.4, 0.2], [-2.4, 1.2, 8.6], b.mat("#605040")));
  b.sign("tk-s", ["機械室", "点検記録　最終　昭和四十七年"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#382a1c", fg: "#fff0c8" });
  b.lamp("tk", [0, 3.1999999999999997, 3.0], "#e8d0a0", 0.09, 6, true);
  b.lamp("tk", [0, 3.1999999999999997, 7.0], "#e8d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 8.0], { ...fig, cloth: "#08060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
