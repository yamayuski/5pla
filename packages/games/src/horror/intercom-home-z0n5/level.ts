import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 団地の一室。居間 x=-3〜3, z=0〜6（南に TV、西の壁にインターホン monitor、北の壁に貼り紙 rules）。
 * 北の hall-door の先が廊下（z=6〜12）で突き当たりが玄関 front-door。東の壁の押し入れ closet-door（z=2〜3）の中に visitor。
 * フック：chimeFlash（モニターが明滅）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#cfc8b4");
  const dark = b.mat("#2a2420");
  const sofa = b.mat("#4a5a4a");
  const wood = b.mat("#5a3a22");

  b.room("living", [0, 0, 3], 6, 6, 2.4, { floor, wall, ceiling: wall }, ["n", "e"]);
  b.wallWithGap("living-n", "x", [0, 0, 6], 6, 2.4, [0, 1.0, 2.1], wall);
  b.wallWithGap("living-e", "z", [3, 0, 3], 6, 2.4, [-0.5, 1.0, 2.1], wall);
  b.door("hall-door", [-0.5, 0, 6], 1.0, 2.1, 0, wood, { open: true, interactive: false });
  b.room("hall", [0, 0, 9], 2, 6, 2.4, { floor: b.mat("#555048"), wall: b.mat("#a8a090"), ceiling: wall }, ["s"]);
  b.door("front-door", [-0.5, 0, 12], 1.0, 2.1, 0, b.mat("#3a4a5a"), { locked: true, interactive: false });
  b.door("closet-door", [3, 0, 2.0], 1.0, 2.1, -Math.PI / 2, wood, { interactive: false });
  b.room("closet", [3.8, 0, 2.5], 1.6, 1.0, 2.1, { floor: dark, wall: dark, ceiling: dark }, ["w"]);

  b.box("sofa", [2.2, 0.5, 0.9], [-1, 0.25, 1.0], sofa);
  b.box("sofa-back", [2.2, 0.5, 0.2], [-1, 0.75, 0.6], sofa, { collide: false });
  b.box("table", [1.2, 0.4, 0.7], [-1, 0.2, 2.4], wood);
  b.box("tv-stand", [1.4, 0.45, 0.4], [1.2, 0.22, 0.25], wood);
  b.sign("tv", ["（放送終了）", "ザーーーーー"], [1.2, 0.7], [1.2, 0.95, 0.46], Math.PI, { bg: "#202428", fg: "#c8d0d8", glow: 0.35 });
  b.box("fridge", [0.7, 1.7, 0.7], [-2.5, 0.85, 5.5], b.mat("#d8d8d8", { specular: 0.4 }));
  b.sign("rules", ["るすばんの おやくそく", "1 チャイムが鳴っても でない", "2 ドアスコープを のぞかない", "3 「ただいま」は 二回ききとる"], [0.9, 0.7], [-1.6, 1.5, 5.88], 0, {
    bg: "#f0ead8",
    fg: "#3a2a1a",
    glow: 0.2,
  });
  b.sign("monitor", ["来訪者  玄関前", "（応答する）"], [0.5, 0.4], [-2.88, 1.5, 3.2], -Math.PI / 2, { bg: "#0a1410", fg: "#70ff90", glow: 0.9 });
  const monB = b.sign("monitor-b", ["来訪者  家の中", "一人"], [0.5, 0.4], [-2.86, 1.5, 3.2], -Math.PI / 2, { bg: "#1a0a0a", fg: "#ff5040", glow: 0.95 });
  monB.setEnabled(false);
  b.sign("hall-clock", ["22:47"], [0.3, 0.15], [-0.7, 2.1, 11.9], 0, { bg: "#101010", fg: "#ff4020", glow: 0.8 });
  b.lamp("living", [0, 2.2, 3], "#ffe8c0", 0.8, 8, true);
  b.lamp("hall", [0, 2.2, 9], "#ffe0b0", 0.6, 6, true);
  b.lamp("closet", [3.8, 2.0, 2.5], "#ff3010", 0.5, 3, false).light.setEnabled(false);

  const visitor = b.figure(
    "visitor",
    [3.8, 0, 2.5],
    { skin: "#d0d4cc", cloth: "#d8d0c0", hair: "#050505", eyes: "#000000", longHair: true, height: 0.95 },
    false,
  );
  visitor.rotation.y = -Math.PI / 2;

  let flash = 0;
  return {
    update: (g, dt) => {
      if (flash > 0) {
        flash = Math.max(0, flash - dt);
        monB.setEnabled(Math.floor(g.elapsed * 9) % 2 === 0 && flash > 0.3);
      }
    },
    custom: {
      chimeFlash: (g) => {
        flash = 2.5;
        g.audio?.play("chime", { x: -2.9, y: 1.5, z: 3.2 }, 0.9);
      },
    },
  };
};
