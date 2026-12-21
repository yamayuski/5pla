import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 民泊の一室（x=-4〜4, z=0〜11）。玄関脇の鍵ボックス lockbox（register）、布団 futon（register）、押入れ closet（register）、
 * 宿泊案内 guide（sign）、出口 exit-door。人影 guest は布団の傍、shadow は押入れの前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a070");
  const wall = b.mat("#e0d8c0");
  const ceil = b.mat("#ece6d4");
  b.room("minpaku", [0, 0, 5.5], 8, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("lockbox", b.box("lockbox", [0.3, 0.4, 0.15], [1.2, 1.2, 0.12], b.mat("#2a2a2e")));
  b.register("futon", b.box("futon", [1.6, 0.2, 2.0], [-2, 0.1, 7], b.mat("#e8e0f0")));
  b.register("closet", b.box("closet", [2.0, 2.2, 0.8], [2.4, 1.1, 10.5], b.mat("#c8b890")));
  b.sign("guide", ["ご宿泊案内", "チェックイン　本日　一名様"], [1.6, 0.6], [-3.95, 1.7, 4], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("log", ["宿泊者名簿", "本日　　 1 名  →  2 名"], [1.2, 0.5], [3.95, 1.7, 5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("minpaku", [0, 2.5, 4], "#ffe8c8", 0.4, 8, true);
  b.lamp("minpaku", [0, 2.5, 8], "#ffe8c8", 0.3, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guest", [-3.0, 0, 8.5], { ...fig, cloth: "#e0e0e8" }, false).rotation.y = Math.PI / 2;
  b.figure("shadow", [2.4, 0, 9.4], { ...fig, cloth: "#101014", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
