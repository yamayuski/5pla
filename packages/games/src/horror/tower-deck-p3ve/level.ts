import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 電波塔の展望フロア（通路 x=-1.5〜1.5, z=0〜30、東側 x=1.5 が一面のガラス窓、西側が塔の芯の壁）。
 * 南端 z=0 にエレベーター（扉 lift-door）、z=8・16・24 にコイン式の望遠鏡 scope-1〜3（調べる）。
 * 窓の外は夜景（発光する小箱 city-*）。人影 far（北端 z=29）、window-fig（窓の外の空中）、behind（最後に南側）。
 * 灯り group deck（z=6, 15, 24）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3c40", { specular: 0.4 });
  const wall = b.mat("#2a2c30");
  const glass = b.mat("#08101a", { alpha: 0.16, specular: 0.9 });
  const metal = b.mat("#8a8e92", { specular: 0.5 });
  const city = b.mat("#ffe090", { emissive: "#c09040" });
  const cityR = b.mat("#ff6a40", { emissive: "#a03820" });

  b.box("floor", [3, 0.2, 30], [0, -0.1, 15], floor);
  b.box("ceil", [3.2, 0.2, 30], [0, 3.1, 15], wall, { collide: false });
  b.box("core-wall", [0.3, 3.0, 30], [-1.65, 1.5, 15], wall);
  b.box("window", [0.05, 3.0, 30], [1.55, 1.5, 15], glass, { collide: true }).isPickable = false;
  b.box("window-low", [0.2, 0.8, 30], [1.6, 0.4, 15], wall);
  b.box("start-wall", [3.4, 3.0, 0.3], [0, 1.5, -0.2], wall);
  b.box("end-wall", [3.4, 3.0, 0.3], [0, 1.5, 30.2], wall);
  b.wallWithGap("lift-wall", "x", [0, 0, 1], 3, 3, [0, 1.2, 2.2], wall);
  b.door("lift-door", [-0.6, 0, 1], 1.2, 2.2, 0, metal, { open: true, interactive: false });
  b.box("lift-cab", [1.6, 2.4, 1.4], [0, 1.2, 0.2], b.mat("#6a6a62"), { collide: false });
  b.sign("floor-sign", ["展望フロア  250 m", "本日の営業は 22:00 まで"], [1.2, 0.5], [-1.48, 2.2, 6], -Math.PI / 2, { bg: "#08101a", fg: "#80d8ff", glow: 0.8 });
  b.sign("rules", ["展望台のご案内", "望遠鏡で 窓の中を のぞかないでください"], [1.0, 0.5], [-1.48, 1.5, 12], -Math.PI / 2, { bg: "#f0ecd8", fg: "#301808", glow: 0.25 });
  for (let i = 0; i < 40; i++) {
    const x = 6 + (i % 5) * 4;
    const z = -10 + ((i * 13) % 56);
    b.box(`city-${i}`, [0.3, 0.3, 0.3], [x, -20 + (i % 7) * 0.3, z], i % 9 === 0 ? cityR : city, { collide: false }).isPickable = false;
  }
  for (const [i, z] of [[1, 8], [2, 16], [3, 24]] as const) {
    const s = b.box(`scope-${i}`, [0.35, 1.3, 0.35], [1.1, 0.65, z], metal);
    b.register(`scope-${i}`, s);
    b.box(`scope-head-${i}`, [0.3, 0.3, 0.7], [1.1, 1.4, z], metal, { collide: false });
    b.sign(`scope-tag-${i}`, ["100円", "望遠鏡"], [0.3, 0.2], [0.92, 1.0, z], Math.PI / 2, { bg: "#e8e0c0", fg: "#a01818", glow: 0.3 });
  }
  for (const z of [6, 15, 24]) {
    b.lamp("deck", [0, 2.8, z], "#f4f0e0", 0.55, 8, true);
  }
  const far = b.figure("far", [0, 0, 28.6], { skin: "#a8acb0", cloth: "#202430", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  far.rotation.y = Math.PI;
  const wf = b.figure("window-fig", [3.0, 0, 12], { skin: "#b0b4b4", cloth: "#d8d8e0", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  wf.rotation.y = -Math.PI / 2;
  const behind = b.figure("behind", [0, 0, 3.2], { skin: "#bcc0c0", cloth: "#202430", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  behind.rotation.y = 0;
  return {};
};
