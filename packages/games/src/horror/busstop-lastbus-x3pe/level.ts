import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山間の田舎道のバス停（敷地 x=-8〜8, z=-3〜50）。待合小屋 shelter（x=-3.5〜-1.5, z=0〜3、灯り group stop）、時刻表 timetable（timetable-b は後半）。
 * 道路は x=0〜3 の帯。バス bus（TransformNode）は最初 z=60 の闇にいて、move で z=11 の停留位置へ。
 * 停車後、乗降口 bus-door（調べる）、運転手 driver、車内の乗客 pax1〜4（最初は非表示）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const asphalt = b.mat("#1c1e20");
  const grass = b.mat("#1a2218");
  const wood = b.mat("#4a3a2a");
  const busMat = b.mat("#c8c4b0", { specular: 0.4 });
  const glow = b.mat("#fff0b0", { emissive: "#c0a060" });

  b.box("grass", [16, 0.2, 55], [0, -0.1, 23.5], grass);
  b.box("road", [4, 0.04, 55], [1.5, 0.02, 23.5], asphalt, { collide: false });
  for (const [n, size, pos] of [
    ["edge-s", [17, 4, 0.2], [0, 2, -3]],
    ["edge-n", [17, 4, 0.2], [0, 2, 51]],
    ["edge-w", [0.2, 4, 55], [-8, 2, 23.5]],
    ["edge-e", [0.2, 4, 55], [8, 2, 23.5]],
  ] as const) {
    b.box(n, size, pos, asphalt).isVisible = false;
  }
  // 待合小屋（開放側は東＝道路側）
  b.box("shelter-roof", [2.4, 0.12, 3.4], [-2.5, 2.3, 1.5], wood, { collide: false });
  b.box("shelter-back", [0.1, 2.3, 3.2], [-3.55, 1.15, 1.5], wood);
  b.box("shelter-side-s", [2.2, 2.3, 0.1], [-2.5, 1.15, -0.1], wood);
  b.box("shelter-side-n", [2.2, 2.3, 0.1], [-2.5, 1.15, 3.1], wood);
  b.box("bench", [0.5, 0.45, 2.0], [-3.1, 0.22, 1.5], wood, { collide: false });
  b.sign("timetable", ["時刻表  ○○口 → 駅前", "22:10  22:40", "最終  22:40"], [0.9, 0.7], [-3.48, 1.5, 0.6], Math.PI / 2, { bg: "#f0ecd8", fg: "#201808", glow: 0.25 });
  const tb = b.sign("timetable-b", ["時刻表  ○○口 → ", "23:59  24:13", "最終  24:13（乗車 一名）"], [0.9, 0.7], [-3.46, 1.5, 0.6], Math.PI / 2, { bg: "#e8e0c0", fg: "#a01818", glow: 0.4 });
  tb.setEnabled(false);
  b.lamp("stop", [-2.5, 2.1, 1.5], "#ffeec0", 0.8, 7, true);
  b.box("pole", [0.1, 2.6, 0.1], [0.4, 1.3, 1.0], wood);
  b.sign("stop-sign", ["○○口", "バス停"], [0.45, 0.35], [0.4, 2.6, 0.94], Math.PI, { bg: "#f8f0d0", fg: "#a01818", glow: 0.35 });

  // バス
  const bus = new TransformNode("bus", b.scene);
  bus.position.set(1.6, 0, 60);
  b.box("bus-body", [2.4, 2.0, 9], [0, 1.2, 0], busMat, { parent: bus, collide: false });
  b.box("bus-roof", [2.4, 0.2, 9], [0, 2.3, 0], b.mat("#8a8678"), { parent: bus, collide: false });
  b.box("bus-glass", [2.42, 0.7, 7.6], [0, 1.75, 0.3], glow, { parent: bus, collide: false });
  for (const sx of [-0.7, 0.7]) {
    b.box(`bus-head-${sx}`, [0.35, 0.2, 0.08], [sx, 0.7, -4.5], glow, { parent: bus, collide: false });
  }
  b.box("bus-dest", [1.6, 0.3, 0.05], [0, 2.0, -4.52], b.mat("#080808", { emissive: "#301000" }), { parent: bus, collide: false });
  b.register("bus", bus);
  const headLamp = b.lamp("bus-head", [1.6, 1.0, 55], "#fff0c0", 1.0, 12, false);
  headLamp.light.setEnabled(false);
  const door = b.box("bus-door", [0.06, 1.7, 0.9], [0.38, 1.0, 7.5], b.mat("#6a6658", { specular: 0.4 }), { collide: false });
  b.register("bus-door", door);
  door.setEnabled(false);
  const st = { skin: "#b4b8b0", cloth: "#202028", hair: "#060606", eyes: "#000000", longHair: true, height: 0.82 };
  [9.6, 11.0, 12.4, 13.8].forEach((z, i) => {
    const f = b.figure(`pax${i + 1}`, [1.6, 0.35, z], { ...st, longHair: i % 2 === 0 }, false);
    f.rotation.y = -Math.PI / 2;
  });
  const driver = b.figure("driver", [0.9, 0, 6.6], { skin: "#c8ccc4", cloth: "#1c2a44", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 }, false);
  driver.rotation.y = -Math.PI / 2;

  return {
    update: () => {
      if (bus.position.z < 58) {
        headLamp.light.setEnabled(true);
        headLamp.light.position.set(bus.position.x, 1.0, bus.position.z - 5.5);
      }
    },
    custom: {
      busDoor: () => {
        door.setEnabled(true);
      },
    },
  };
};
