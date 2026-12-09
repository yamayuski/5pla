import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ペンションの地下ワインセラー（x=-3〜3, z=0〜20）。両側に棚、瓶のラベル看板 b1〜b5（interact）。
 * 階段の出口 stairs-door は施錠される。人影 s1〜s2 は棚の陰。奥の棚 last に影 keeper。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4440");
  const wall = b.mat("#6a5e52");
  const ceil = b.mat("#3a3430");
  const wood = b.mat("#4a3020");
  b.room("cellar", [0, 0, 10], 6, 20, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("stairs-wall", "x", [0, 0, 0], 6, 2.6, [0, 1.0, 2.1], wall);
  b.door("stairs-door", [-0.5, 0, 0], 1.0, 2.1, 0, b.mat("#6a4a2a"), { locked: false, interactive: false });
  for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) {
    b.box(`rack-${sx}-${i}`, [0.9, 2.2, 3.2], [sx * 2.4, 1.1, 3 + i * 3.6], wood);
    for (let k = 0; k < 4; k++) b.cylinder(`bottle-${sx}-${i}-${k}`, 0.3, 0.12, [sx * 1.9, 0.5 + k * 0.45, 3 + i * 3.6], b.mat("#183018", { specular: 0.6 }), { collide: false });
  }
  [[4, 1, "1998"], [8, -1, "2004"], [12, 1, "2011"], [16, -1, "2019"], [19, 1, "2027"]].forEach(([z, side, y], i) => {
    b.sign(`b${i + 1}`, ["ヴィンテージ", String(y)], [0.5, 0.3], [(side as number) * 1.9, 1.3, z as number], (side as number) > 0 ? Math.PI / 2 : -Math.PI / 2, { bg: "#f0e8c8", fg: "#331", glow: 0.5 });
  });
  b.sign("order", ["お客様のご注文", "『一番古い赤を、一本』"], [1.0, 0.4], [0, 1.6, 0.2], Math.PI, { bg: "#f4f0e0", fg: "#331", glow: 0.25 });
  b.lamp("cellar", [0, 2.4, 4], "#ffcc80", 0.4, 6, true);
  b.lamp("cellar", [0, 2.4, 12], "#ffcc80", 0.35, 6, true);
  b.lamp("last", [0, 2.4, 19], "#ffffff", 0.9, 5, true).light.setEnabled(false);
  const st = { skin: "#a09c94", cloth: "#2a2420", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("s1", [1.5, 0, 9.8], st, false).rotation.y = Math.PI * 1.5;
  b.figure("s2", [-1.4, 0, 14.0], { ...st, longHair: true }, false).rotation.y = Math.PI / 2;
  b.figure("keeper", [0, 0, 19.0], { ...st, cloth: "#d8d4c8", height: 1.1, longHair: true }, false).rotation.y = Math.PI;
  return {};
};
