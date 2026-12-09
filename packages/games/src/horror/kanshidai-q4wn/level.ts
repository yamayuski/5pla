import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 海水浴場の監視台（高さ3mの台の上、x=-2〜2, z=0〜4）。台の上は狭く、足元に双眼鏡 binos。
 * 海 sea は奥（z=6〜60）。波間の人影 h1〜h4 は沖に浮かぶ。梯子口 ladder の下に人影 climber。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#6a5a48");
  const sea = b.mat("#06101a", { specular: 0.8 });
  b.box("deck", [4, 0.2, 4], [0, -0.1, 2], wood);
  b.box("rail-n", [4, 1.0, 0.1], [0, 0.5, 4], wood);
  b.box("rail-w", [0.1, 1.0, 4], [-2, 0.5, 2], wood);
  b.box("rail-e", [0.1, 1.0, 4], [2, 0.5, 2], wood);
  b.box("rail-s", [4, 1.0, 0.1], [0, 0.5, 0], wood);
  b.box("roof", [4.4, 0.15, 4.4], [0, 2.6, 2], wood, { collide: false });
  for (const [x, z] of [[-2, 0], [2, 0], [-2, 4], [2, 4]] as Array<[number, number]>) b.box(`post-${x}-${z}`, [0.15, 2.6, 0.15], [x, 1.3, z], wood);
  b.box("sea", [200, 0.1, 100], [0, -3.0, 55], sea, { collide: false }).isPickable = false;
  b.box("sand", [200, 0.1, 40], [0, -3.0, -20], b.mat("#403a30"), { collide: false }).isPickable = false;
  b.sign("rule", ["遊泳禁止", "高波・離岸流に注意"], [1.2, 0.5], [0, 1.4, 3.9], Math.PI, { bg: "#c02020", fg: "#fff", glow: 0.3 });
  b.sign("binos", ["双眼鏡を覗く"], [0.5, 0.2], [0, 1.1, 3.8], 0, { bg: "#202830", fg: "#a0d0ff", glow: 0.5 });
  b.sign("ladder-sign", ["梯子"], [0.4, 0.15], [0, 0.9, 0.15], Math.PI, { bg: "#202020", fg: "#bbb" });
  b.lamp("tower", [0, 2.3, 2], "#ffd8a0", 0.5, 6, true);
  const st = { skin: "#9aa0a0", cloth: "#202830", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true };
  for (let i = 0; i < 4; i++) {
    const f = b.figure(`h${i + 1}`, [-9 + i * 6, -2.9, 30 + (i % 2) * 8], { ...st, height: 0.9 }, false);
    f.rotation.y = Math.PI;
  }
  const c = b.figure("climber", [0, 0, 0.75], st, false);
  c.rotation.y = 0;
  return {};
};
