import type { Mesh } from "@babylonjs/core/Meshes/mesh";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 水族館の回遊水槽トンネル（通路 x=-1.5〜1.5, z=0〜30。両側がガラスで、その外が水槽 x=±1.5〜±4.5）。
 * 手前 z=3 に出口側の柵戸 exit-gate、通路の奥 z=30 が出口。魚 fish-0〜7 は update で泳ぐ。
 * 右（東）の水槽に swimmer（人影）、最後に通路内へ現れる walker。灯り group tank（青い水槽灯、z=5/14/23）。
 * 水槽のプレート tank-sign（tank-sign-b は後半）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a44");
  const waterMat = b.mat("#0a2a50", { alpha: 0.32, specular: 0.6 });
  const glass = b.mat("#102030", { alpha: 0.18, specular: 0.9 });
  const dark = b.mat("#06101a");
  const fishMat = b.mat("#ffa040", { emissive: "#603010" });
  const fishWhite = b.mat("#d8e8f0", { emissive: "#405060" });

  b.box("floor", [3, 0.2, 31], [0, -0.1, 15], floor);
  b.box("ceil", [3.4, 0.2, 31], [0, 2.7, 15], dark, { collide: false });
  b.box("start-wall", [3.4, 2.7, 0.3], [0, 1.35, -0.2], dark);
  b.box("end-wall", [3.4, 2.7, 0.3], [0, 1.35, 30.3], dark);
  for (const sx of [-1, 1]) {
    b.box(`glass-${sx}`, [0.06, 2.6, 30], [sx * 1.5, 1.3, 15], glass, { collide: true }).isPickable = false;
    b.box(`water-${sx}`, [3, 2.6, 30], [sx * 3.0, 1.3, 15], waterMat, { collide: false }).isPickable = false;
    b.box(`tank-back-${sx}`, [0.3, 2.8, 30.6], [sx * 4.7, 1.4, 15], dark);
    b.box(`tank-floor-${sx}`, [3, 0.1, 30], [sx * 3.0, 0.02, 15], b.mat("#3a4a44"), { collide: false });
  }
  b.sign("tank-sign", ["回遊水槽", "魚の数  238 匹"], [0.7, 0.4], [-1.44, 1.2, 4], Math.PI / 2, { bg: "#08202a", fg: "#80e0ff", glow: 0.7 });
  const tb = b.sign("tank-sign-b", ["回遊水槽", "魚の数  238 匹 + 1"], [0.7, 0.4], [-1.43, 1.2, 4], Math.PI / 2, { bg: "#200808", fg: "#ff5050", glow: 0.9 });
  tb.setEnabled(false);
  b.sign("exit-sign", ["出口  EXIT"], [1.0, 0.3], [0, 2.3, 29.9], Math.PI, { bg: "#0a3a1a", fg: "#80ff90", glow: 0.9 });
  b.door("exit-gate", [-1.5, 0, 3], 3, 2.4, 0, b.mat("#4a5a62"), { open: true, interactive: false });
  for (const z of [5, 14, 23]) {
    b.lamp("tank", [0, 2.5, z], "#60b0ff", 0.8, 9, true);
  }
  const fish: Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const f = b.box(`fish-${i}`, [0.1, 0.12, 0.35], [(i % 2 ? 1 : -1) * (2.2 + (i % 3) * 0.7), 0.8 + (i % 4) * 0.3, 3 + i * 3.4], i % 3 ? fishMat : fishWhite, { collide: false });
    f.isPickable = false;
    fish.push(f);
  }
  const swimmer = b.figure("swimmer", [3.0, 0, 10], { skin: "#9ab0b8", cloth: "#14202a", hair: "#080c10", eyes: "#000000", longHair: true, height: 1.0 }, false);
  swimmer.rotation.y = -Math.PI / 2;
  const walker = b.figure("walker", [0, 0, 27], { skin: "#a0b4bc", cloth: "#14202a", hair: "#080c10", eyes: "#000000", longHair: true, height: 1.0 }, false);
  walker.rotation.y = Math.PI;

  let frozen = false;
  return {
    update: (g) => {
      if (frozen) return;
      fish.forEach((f, i) => {
        const sx = i % 2 ? 1 : -1;
        f.position.z = 3 + i * 3.4 + Math.sin(g.elapsed * 0.6 + i) * 3;
        f.position.x = sx * (2.2 + (i % 3) * 0.7);
        f.rotation.y = Math.cos(g.elapsed * 0.6 + i) > 0 ? 0 : Math.PI;
      });
    },
    custom: {
      freezeFish: () => {
        frozen = true;
      },
      markTank: () => {
        tb.setEnabled(true);
      },
    },
  };
};
