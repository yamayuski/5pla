import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 立体駐車場の地下三階（x=-8〜8, z=0〜30、天井 2.4m）。北端 z=30 の出口にシャッター shutter（幅 4、x=-2〜2）、
 * 手前（z=27）に精算機 machine。自分の車は南西 z=3。柱 pillar（x=±3.5）が z=6, 12, 18, 24 に並び、柱番号の札 floor-sign。
 * 無人の車 phantom（ヘッドライトだけが光る）が x=3.5 のレーンを動く。降りてくる運転手 driver。灯り group d1/d2/d3/exit。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const concrete = b.mat("#5a5c5e");
  const ceil = b.mat("#3a3c3e");
  const line = b.mat("#d0c040", { emissive: "#403810" });
  const carA = b.mat("#303844", { specular: 0.5 });
  const carB = b.mat("#6a2a2a", { specular: 0.5 });
  const lampMat = b.mat("#fff8c0", { emissive: "#fff0a0" });

  b.room("deck", [0, 0, 15], 16, 30, 2.4, { floor: concrete, wall: concrete, ceiling: ceil }, ["n"]);
  b.wallWithGap("exit", "x", [0, 0, 30], 16, 2.4, [0, 4, 2.2], concrete);
  b.door("shutter", [-2, 0, 30], 4, 2.2, 0, b.mat("#6a6e72", { specular: 0.4 }), { open: true, interactive: false });
  b.sign("exit-sign", ["出口  EXIT", "↑ 地上"], [1.4, 0.4], [0, 2.2, 29.9], Math.PI, { bg: "#0a3a1a", fg: "#80ff90", glow: 0.9 });
  for (const z of [6, 12, 18, 24]) {
    for (const sx of [-1, 1]) {
      b.box(`pillar-${sx}-${z}`, [0.6, 2.4, 0.6], [sx * 3.5, 1.2, z], concrete);
    }
    b.box(`stripe-${z}`, [8, 0.01, 0.12], [-4.2, 0.01, z + 3], line, { collide: false });
  }
  b.sign("floor-sign", ["B3", "3 - 6"], [0.5, 0.5], [-3.5, 1.8, 17.69], Math.PI, { bg: "#103060", fg: "#ffffff", glow: 0.5 });
  const floorB = b.sign("floor-sign-b", ["B13", "13 - 13"], [0.5, 0.5], [-3.5, 1.8, 17.68], Math.PI, { bg: "#601010", fg: "#ffd0d0", glow: 0.7 });
  floorB.setEnabled(false);
  // 駐車中の車（装飾）
  for (const [i, x, z, m] of [[0, -7, 8, carA], [1, -7, 14, carB], [2, 7, 9, carB], [3, 7, 20, carA], [4, -7, 22, carB]] as const) {
    b.box(`parked-${i}`, [1.8, 1.1, 4.2], [x, 0.55, z], m);
  }
  const mine = b.box("mycar", [1.8, 1.1, 4.2], [-5.5, 0.55, 3], b.mat("#1a2a4a", { specular: 0.6 }));
  b.register("mycar", mine);
  const machine = b.box("machine", [0.7, 1.4, 0.5], [-4.5, 0.7, 28.5], b.mat("#8a8e92"));
  b.register("machine", machine);
  b.sign("machine-screen", ["駐車料金", "¥0　（入庫 3日前）"], [0.5, 0.3], [-4.5, 1.2, 28.24], Math.PI, { bg: "#0a1a2a", fg: "#80d0ff", glow: 0.8 });
  b.lamp("exit", [0, 2.3, 27], "#fff4d8", 0.8, 9, true);
  b.lamp("d1", [0, 2.3, 21], "#fff4d8", 0.7, 9, true);
  b.lamp("d2", [0, 2.3, 13], "#fff4d8", 0.7, 9, true);
  b.lamp("d3", [0, 2.3, 5], "#fff4d8", 0.7, 9, true);
  void lampMat;

  const phantom = new TransformNode("phantom", b.scene);
  phantom.position.set(3.5, 0, 1.5);
  b.box("phantom-body", [1.8, 1.0, 4.4], [0, 0.55, 0], b.mat("#101014", { specular: 0.6 }), { parent: phantom, collide: false });
  b.box("phantom-roof", [1.5, 0.5, 2.2], [0, 1.25, -0.2], b.mat("#08080c"), { parent: phantom, collide: false });
  for (const sx of [-0.6, 0.6]) {
    b.box(`phantom-lamp-${sx}`, [0.35, 0.2, 0.08], [sx, 0.6, 2.22], lampMat, { parent: phantom, collide: false });
  }
  phantom.setEnabled(false);
  b.register("phantom", phantom);
  const headlight = b.lamp("head", [3.5, 0.9, 3.5], "#fff4c0", 1.0, 9, false);
  headlight.light.setEnabled(false);
  const driver = b.figure("driver", [2.3, 0, 21.5], { skin: "#bcc0b8", cloth: "#181820", hair: "#060606", eyes: "#000000", longHair: false, height: 1.05 }, false);
  driver.rotation.y = Math.PI;

  return {
    update: () => {
      if (phantom.isEnabled()) {
        headlight.light.position.set(phantom.position.x, 0.9, phantom.position.z + 2.8);
      }
    },
    custom: {
      headOn: () => {
        headlight.light.setEnabled(true);
      },
      headOff: () => {
        headlight.light.setEnabled(false);
      },
      floorB: () => {
        floorB.setEnabled(true);
      },
    },
  };
};
