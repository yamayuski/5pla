import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜勤の病棟。廊下 x=-1.5〜1.5, z=0〜24。西側に病室 301(z=3)・302(z=9)・303(z=15)・304(z=21)、各室 x=-4.5〜-1.5。
 * 手前（z=0 側）がナースステーション。呼出表示 call-board（call-board-b は後半）、各室の入口の札 room-30N が調べる対象、
 * 戸は door-30N。人影 fig-301（301 号室の壁向き）と fig-303（303 号室のベッド）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9088");
  const wall = b.mat("#d4d8d0");
  const doorMat = b.mat("#6a7a78");
  const bedMat = b.mat("#c8ccd0");
  const dark = b.mat("#2a2e30");

  b.room("hall", [0, 0, 12], 3, 24, 2.6, { floor, wall, ceiling: wall }, ["w"]);
  for (const [n, z] of [["301", 3], ["302", 9], ["303", 15], ["304", 21]] as const) {
    b.wallWithGap(`wall-${n}`, "z", [-1.5, 0, z], 6, 2.6, [0, 1.0, 2.1], wall);
    b.room(`room-${n}`, [-3, 0, z], 3, 5.8, 2.6, { floor, wall, ceiling: wall }, ["e"]);
    b.door(`door-${n}`, [-1.5, 0, z + 0.5], 1.0, 2.1, Math.PI / 2, doorMat, { interactive: false });
    b.box(`bed-${n}`, [1.0, 0.5, 2.0], [-3.8, 0.25, z], bedMat);
    b.box(`curtain-${n}`, [0.05, 2.0, 2.0], [-2.6, 1.0, z - 2], dark, { collide: false });
    b.sign(`room-${n}`, [`${n} 号室`, "（札は 空欄）"], [0.5, 0.3], [-1.46, 1.8, z - 0.9], -Math.PI / 2, { bg: "#e8e8e0", fg: "#202020", glow: 0.25 });
  }
  b.box("station-desk", [2.0, 1.0, 0.6], [0, 0.5, 1.2], b.mat("#6a5a48"));
  b.sign("call-board", ["呼出  なし", "巡回 異常なし"], [0.9, 0.5], [0, 1.8, 0.1], Math.PI, { bg: "#101810", fg: "#60ff60", glow: 0.7 });
  const boardB = b.sign("call-board-b", ["呼出  303", "呼出  303　呼出  303"], [0.9, 0.5], [0, 1.8, 0.12], Math.PI, { bg: "#200808", fg: "#ff4040", glow: 0.95 });
  boardB.setEnabled(false);
  b.sign("exit-sign", ["非常階段 →"], [0.8, 0.25], [0, 2.35, 23.9], 0, { bg: "#0a3a1a", fg: "#80ff90", glow: 0.8 });
  b.lamp("hall", [0, 2.5, 4], "#e8f0ea", 0.7, 8, true);
  b.lamp("hall", [0, 2.5, 12], "#e8f0ea", 0.7, 8, true);
  b.lamp("hall", [0, 2.5, 20], "#e8f0ea", 0.7, 8, true);
  b.lamp("r301", [-3, 2.4, 3], "#e8ffe8", 0.5, 5, true).light.setEnabled(false);
  b.lamp("r303", [-3, 2.4, 15], "#ff6050", 0.5, 5, true).light.setEnabled(false);

  const fig301 = b.figure("fig-301", [-3.6, 0, 3.6], { skin: "#c0c4bc", cloth: "#b8d0d8", hair: "#101010", eyes: "#000000", longHair: true }, false);
  fig301.rotation.y = -Math.PI / 2;
  const fig303 = b.figure("fig-303", [-3.8, 0.5, 15], { skin: "#cdd0c8", cloth: "#e8e8e8", hair: "#080808", eyes: "#000000", longHair: true, height: 0.8 }, false);
  fig303.rotation.y = Math.PI / 2;

  let blink = 0;
  return {
    update: (g, dt) => {
      if (blink > 0) {
        blink = Math.max(0, blink - dt);
        boardB.setEnabled(Math.floor(g.elapsed * 6) % 2 === 0);
      }
    },
    custom: {
      boardBlink: (g) => {
        blink = 3;
        g.audio?.play("buzz", { x: 0, y: 1.8, z: 0.2 }, 0.7);
      },
      boardOn: () => {
        boardB.setEnabled(true);
      },
    },
  };
};
