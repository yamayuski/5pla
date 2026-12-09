import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 理髪店（x=-4〜4, z=0〜10）。三つの椅子 chair-1〜3（z=6）と鏡 mirror-1〜3（奥壁 z=9.9）。
 * 鏡に映る人影 refl（鏡の中の人影のつもりで鏡前に配置）、背後の客 guest、入口ドア exit-door。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a38");
  const wall = b.mat("#d8d2c4");
  const ceil = b.mat("#e8e4d8");
  const leather = b.mat("#7a2828");
  b.room("shop", [0, 0, 5], 8, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    const x = -2.4 + i * 2.4;
    b.register("chair-" + (i + 1), b.box("chair-" + (i + 1), [0.8, 0.9, 0.8], [x, 0.45, 7.6], leather));
    b.sign("mirror-" + (i + 1), ["", ""], [1.3, 1.5], [x, 1.5, 9.95], 0, { bg: "#aab4b8", fg: "#aab4b8" });
  }
  b.register("pole", b.box("pole", [0.2, 1.6, 0.2], [3.5, 0.8, 1.2], b.mat("#f0f0f0"), { collide: false }));
  b.sign("hours", ["本日の営業は終了しました", "最終受付 午後七時"], [1.2, 0.4], [-3.95, 1.7, 3], Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.sign("order", ["三番席", "お席へどうぞ"], [0.8, 0.3], [0, 2.3, 9.9], 0, { bg: "#1c1c1c", fg: "#e8d8a0", glow: 0.5 });
  b.lamp("shop", [-2, 2.6, 4], "#fff4d8", 0.6, 8, true);
  b.lamp("shop", [2, 2.6, 7], "#fff4d8", 0.6, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("refl", [0, 0, 9.0], { ...fig, cloth: "#202020" }, false).rotation.y = Math.PI;
  b.figure("guest", [0, 0, 6.2], { ...fig, cloth: "#3a3040", longHair: true }, false);
  return {};
};
