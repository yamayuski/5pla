import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * マンションの管理人室（x=-2〜2, z=0〜4）と、北のガラス越しに見えるエントランスロビー（x=-4〜4, z=4〜14）。
 * 管理人室の東壁（x=2）に防犯カメラのモニター monitor-a / monitor-b / monitor-c、南の戸 office-door（z=0）。
 * ロビーの突き当たり z=14 にエレベーター（表示 elev-ind、灯り group elev）、ロビー灯 group lobby。
 * 人影：lobby-fig（ロビーに立つ）、behind-fig（最後に管理人室の隅に立つ）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7468");
  const wall = b.mat("#c4bfae");
  const marble = b.mat("#9a9a96", { specular: 0.5 });
  const desk = b.mat("#5a4030");
  const glass = b.mat("#0a1018", { alpha: 0.22, specular: 0.9 });

  b.room("office", [0, 0, 2], 4, 4, 2.6, { floor, wall, ceiling: wall }, ["n", "s"]);
  b.wallWithGap("south", "x", [0, 0, 0], 4, 2.6, [0, 1.0, 2.1], wall);
  b.door("office-door", [-0.5, 0, 0], 1.0, 2.1, 0, desk, { open: true, interactive: false });
  // 北壁は腰壁＋ガラス窓（ロビーが見える）
  b.box("north-lo", [4, 0.9, 0.12], [0, 0.45, 4], wall);
  b.box("north-hi", [4, 0.5, 0.12], [0, 2.35, 4], wall, { collide: false });
  b.box("north-glass", [4, 1.2, 0.04], [0, 1.5, 4], glass, { collide: true }).isPickable = false;
  b.room("lobby", [0, 0, 9], 8, 10, 3.2, { floor: marble, wall: b.mat("#a8a498"), ceiling: wall }, ["s"]);
  b.box("desk", [1.6, 0.8, 0.7], [-0.9, 0.4, 1.0], desk);
  b.box("chair", [0.5, 0.5, 0.5], [-0.9, 0.25, 0.4], b.mat("#202020"), { collide: false });
  b.sign("monitor-a", ["CAM1 ロビー  異常なし", "CAM2 EV前  異常なし", "CAM3 駐輪場 異常なし"], [0.9, 0.55], [1.94, 1.45, 2.0], Math.PI / 2, { bg: "#0a1410", fg: "#60ff90", glow: 0.8 });
  const monB = b.sign("monitor-b", ["CAM1 ロビー  人影 1", "CAM2 EV前  人影 1", "CAM3 駐輪場 異常なし"], [0.9, 0.55], [1.93, 1.45, 2.0], Math.PI / 2, { bg: "#1a1208", fg: "#ffc040", glow: 0.9 });
  const monC = b.sign("monitor-c", ["CAM1 ロビー  人影 0", "CAM4 管理人室 人影 2", "CAM4 管理人室 人影 2"], [0.9, 0.55], [1.92, 1.45, 2.0], Math.PI / 2, { bg: "#200808", fg: "#ff4030", glow: 1.0 });
  monB.setEnabled(false);
  monC.setEnabled(false);
  b.sign("rules", ["夜間見回り心得", "モニターに映る人を 数えること", "数が合わないときは 見ないこと"], [0.9, 0.55], [-1.94, 1.6, 2.2], -Math.PI / 2, { bg: "#f0ecd8", fg: "#301808", glow: 0.2 });
  b.sign("elev-ind", ["B1", "▼"], [0.5, 0.3], [0, 2.7, 13.9], Math.PI, { bg: "#080808", fg: "#ff6a20", glow: 0.9 });
  b.box("elev-frame", [1.6, 2.4, 0.15], [0, 1.2, 13.9], b.mat("#7a7e80", { specular: 0.5 }));
  b.box("sofa", [2.4, 0.5, 0.8], [-2.5, 0.25, 9], b.mat("#3a3a40"), { collide: true });
  b.lamp("office", [0, 2.4, 2], "#ffe8c0", 0.6, 6, true);
  b.lamp("lobby", [0, 3.0, 7], "#eef0ff", 0.7, 9, true);
  b.lamp("lobby", [0, 3.0, 11], "#eef0ff", 0.7, 9, true);
  b.lamp("elev", [0, 3.0, 13.5], "#ff8040", 0.6, 5, true).light.setEnabled(false);

  const lf = b.figure("lobby-fig", [0, 0, 10.5], { skin: "#bcc0b8", cloth: "#2a2a30", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 }, false);
  lf.rotation.y = Math.PI;
  const bf = b.figure("behind-fig", [-1.5, 0, 0.8], { skin: "#c8ccc4", cloth: "#d8d0c8", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  bf.rotation.y = Math.PI / 2;

  return {
    custom: {
      monitorNoise: (g) => {
        g.audio?.play("static", { x: 1.9, y: 1.4, z: 2 }, 0.5);
      },
    },
  };
};
