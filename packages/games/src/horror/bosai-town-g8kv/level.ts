import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 海沿いの小さな町の夜の通り（通り x=-3〜3, z=0〜46、両側が民家の壁）。南端 z=0 の町の入口に門 town-gate、
 * 通りに防犯灯 group s1(z=8) / s2(z=18) / s3(z=28) / s4(z=38)、民家の窓の明かり win-0〜7（update ではなくトリガーで消える）。
 * 門前に立つ町の人影 g1(z=14, 西) / g2(z=24, 東) / g3(z=34, 西)、通りの奥 z=42 に町内会長 chief（最初は非表示）。
 * 防災無線のスピーカー speaker-1〜3（z=10, 24, 36）。突き当たりに自宅の戸 home-door（z=46）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#26282a");
  const wall = b.mat("#6a665a");
  const roof = b.mat("#3a3632");
  const winOn = b.mat("#ffe8a0", { emissive: "#b08840" });
  const metal = b.mat("#5a6068");

  b.box("road", [6, 0.2, 48], [0, -0.1, 23], road);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      b.box(`house-${sx}-${i}`, [3, 3.4, 4.6], [sx * 4.6, 1.7, 3 + i * 6], wall);
      b.box(`house-roof-${sx}-${i}`, [3.4, 0.5, 5], [sx * 4.6, 3.6, 3 + i * 6], roof, { collide: false });
    }
    b.box(`edge-${sx}`, [0.2, 3, 48], [sx * 3.1, 1.5, 23], wall).isVisible = false;
  }
  for (let i = 0; i < 8; i++) {
    const sx = i % 2 ? 1 : -1;
    const w = b.box(`win-${i}`, [0.05, 0.7, 0.9], [sx * 3.07, 1.7, 3 + i * 6], winOn, { collide: false });
    w.isPickable = false;
    b.register(`win-${i}`, w);
  }
  b.box("end-wall", [6.4, 3.4, 0.3], [0, 1.7, 47.3], wall);
  b.box("start-wall", [6.4, 3.4, 0.3], [0, 1.7, -1.3], wall);
  b.box("gate-post-l", [0.3, 2.4, 0.3], [-1.5, 1.2, 1], metal);
  b.box("gate-post-r", [0.3, 2.4, 0.3], [1.5, 1.2, 1], metal);
  b.door("town-gate", [-1.5, 0, 1], 3, 2.0, 0, metal, { open: true, interactive: false });
  b.sign("welcome", ["ようこそ ○○町へ", "夜間の外出は お控えください"], [1.4, 0.5], [0, 2.4, 0.9], Math.PI, { bg: "#e8e0c0", fg: "#103060", glow: 0.25 });
  for (const [i, z] of [[1, 8], [2, 18], [3, 28], [4, 38]] as const) {
    b.box(`pole-${i}`, [0.12, 3.6, 0.12], [-2.8, 1.8, z], metal);
    b.lamp(`s${i}`, [-2.5, 3.5, z], "#ffe8c0", 0.9, 10, true);
  }
  for (const [i, z] of [[1, 10], [2, 24], [3, 36]] as const) {
    const sp = b.box(`speaker-${i}`, [0.5, 0.35, 0.4], [2.8, 3.2, z], metal, { collide: false });
    b.register(`speaker-${i}`, sp);
    b.box(`speaker-pole-${i}`, [0.12, 3.2, 0.12], [2.85, 1.6, z], metal, { collide: false });
  }
  const homeDoor = b.box("home-door", [1.1, 2.1, 0.12], [0, 1.05, 47.1], b.mat("#4a3020"));
  b.register("home-door", homeDoor);
  const st = { skin: "#aab0aa", cloth: "#2a2a30", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 };
  const g1 = b.figure("g1", [-2.4, 0, 14], st, false);
  g1.rotation.y = Math.PI / 2;
  const g2 = b.figure("g2", [2.4, 0, 24], { ...st, longHair: true }, false);
  g2.rotation.y = -Math.PI / 2;
  const g3 = b.figure("g3", [-2.4, 0, 34], st, false);
  g3.rotation.y = Math.PI / 2;
  const chief = b.figure("chief", [0, 0, 43], { skin: "#c4c8c0", cloth: "#1c3a3a", hair: "#e8e8e8", eyes: "#000000", longHair: false, height: 1.05 }, false);
  chief.rotation.y = Math.PI;
  return {
    custom: {
      windowsOff: () => {
        for (let i = 0; i < 8; i++) {
          b.scene.getMeshByName(`win-${i}`)?.setEnabled(false);
        }
      },
      windowsHalf: () => {
        for (let i = 0; i < 8; i += 2) {
          b.scene.getMeshByName(`win-${i}`)?.setEnabled(false);
        }
      },
    },
  };
};
