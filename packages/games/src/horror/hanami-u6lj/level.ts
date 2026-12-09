import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の桜並木の公園（x=-9〜9, z=0〜30）。中央に大きな桜の木とブルーシート sheet（z=16）。
 * 紙コップ cup1〜cup5（interact）。ぼんぼり group lantern。輪に座る人影 sit1〜sit5。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const grass = b.mat("#243020");
  const bark = b.mat("#3a2a20");
  const bloom = b.mat("#e8b8c8", { emissive: "#402030" });
  b.box("park", [20, 0.1, 34], [0, -0.05, 14], grass);
  for (const sx of [-1, 1]) b.box(`wall-${sx}`, [0.4, 3, 34], [sx * 10, 1.5, 14], b.mat("#101820"));
  b.box("wall-n", [20, 3, 0.4], [0, 1.5, 31], b.mat("#101820"));
  b.box("wall-s", [20, 3, 0.4], [0, 1.5, -3], b.mat("#101820"));
  b.cylinder("trunk", 6, 1.4, [0, 3, 16], bark);
  b.box("crown", [7, 1.6, 7], [0, 6.4, 16], bloom, { collide: false });
  for (const [x, z] of [[-6, 6], [6, 8], [-6, 22], [6, 24]] as Array<[number, number]>) {
    b.cylinder(`tree-${x}-${z}`, 5, 0.6, [x, 2.5, z], bark);
    b.box(`bloom-${x}-${z}`, [3.6, 1.2, 3.6], [x, 5.4, z], bloom, { collide: false });
  }
  b.box("sheet", [6, 0.03, 5], [0, 0.02, 16], b.mat("#2858c0"), { collide: false });
  [[-1.8, 14.3], [-0.6, 13.6], [0.6, 13.6], [1.8, 14.3], [0, 17.5]].forEach(([x, z], i) => {
    b.box(`cupbase-${i + 1}`, [0.3, 0.1, 0.3], [x ?? 0, 0.06, z ?? 0], b.mat("#ffffff"), { collide: false });
    b.sign(`cup${i + 1}`, ["紙コップ"], [0.4, 0.14], [x ?? 0, 0.5, (z ?? 0) - 0.3], Math.PI, { bg: "#f8f4e8", fg: "#223", glow: 0.45 });
  });
  b.sign("rule", ["場所取り", "◯◯会　夜桜の宴"], [1.2, 0.5], [-3.6, 1.2, 3], 0, { bg: "#f8f0f0", fg: "#a02050", glow: 0.35 });
  for (let i = 0; i < 5; i++) b.lamp("lantern", [-6 + i * 3, 2.6, 10 + (i % 2) * 8], "#ffb0c0", 0.35, 7, true);
  b.lamp("moon", [0, 7, 16], "#c0d0ff", 0.7, 16, true).light.setEnabled(false);
  const st = { skin: "#a8a6a8", cloth: "#d0b0c0", hair: "#050505", eyes: "#000000", height: 0.85 };
  [[-1.8, 15.6], [-0.6, 15.0], [0.6, 15.0], [1.8, 15.6], [0, 18.6]].forEach(([x, z], i) => {
    b.figure(`sit${i + 1}`, [x ?? 0, 0.05, z ?? 0], { ...st, longHair: i % 2 === 0 }, false).rotation.y = Math.PI * (i === 4 ? 0 : 1) * 1;
  });
  b.figure("host", [0, 0, 20.5], { ...st, cloth: "#202030", height: 1.15, longHair: true }, false).rotation.y = Math.PI;
  return {};
};
