import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 残業中の十三階オフィス（x=-5〜5, z=0〜20）。自席は南端 z=1、デスクの島が z=4・8・12 に並び、
 * 東壁の z=15 に複合機 copier、北端 z=20 にエレベーター（扉 elev-door、かご cab、中に colleague、階数表示 elev-ind）。
 * 照明は人感センサー風に group a(z=3) / b(z=8) / c(z=13) / hall(z=18)。フック：printSheet（複合機が紙を吐く）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const carpet = b.mat("#4a4e54");
  const wall = b.mat("#c8ccd0");
  const desk = b.mat("#8a8e90");
  const part = b.mat("#5a6068");
  const copierMat = b.mat("#d8dadc", { specular: 0.4 });

  b.room("office", [0, 0, 10], 10, 20, 2.8, { floor: carpet, wall, ceiling: wall }, ["n"]);
  b.wallWithGap("north", "x", [0, 0, 20], 10, 2.8, [0, 1.2, 2.2], wall);
  b.room("cab", [0, 0, 21.3], 2, 2.6, 2.6, { floor: b.mat("#6a6a62"), wall: b.mat("#9a9a90"), ceiling: wall }, ["s"]);
  b.door("elev-door", [-0.6, 0, 20], 1.2, 2.2, 0, b.mat("#a8aaa8", { specular: 0.6 }), { locked: true, interactive: false });
  const ind = b.sign("elev-ind", ["B2", "▲"], [0.5, 0.3], [0, 2.4, 19.9], Math.PI, { bg: "#080808", fg: "#ff6a20", glow: 0.9 });
  void ind;
  for (const z of [4, 8, 12]) {
    for (const sx of [-1, 1]) {
      b.box(`desk-${sx}-${z}`, [1.6, 0.75, 1.0], [sx * 2.6, 0.38, z], desk);
      b.box(`part-${sx}-${z}`, [1.8, 1.2, 0.06], [sx * 2.6, 1.0, z + 0.55], part, { collide: false });
      b.box(`pc-${sx}-${z}`, [0.5, 0.35, 0.05], [sx * 2.6, 1.0, z - 0.1], b.mat("#0a1018", { emissive: "#0a2030" }), { collide: false });
    }
  }
  const copier = b.box("copier", [0.9, 1.1, 0.7], [4.4, 0.55, 15], copierMat);
  b.register("copier", copier);
  b.sign("copier-panel", ["コピー　1/∞", "用紙: 取り出し口"], [0.5, 0.25], [3.99, 1.2, 15], -Math.PI / 2, { bg: "#0a1a2a", fg: "#80d0ff", glow: 0.8 });
  b.sign("memo", ["残業のお知らせ", "本日 最終退室者: ・・・・"], [0.8, 0.5], [0, 1.8, 0.1], Math.PI, { bg: "#f4f0d0", fg: "#302010", glow: 0.15 });
  b.sign("clock", ["23:48"], [0.5, 0.25], [-4.95, 2.2, 10], Math.PI / 2, { bg: "#080808", fg: "#ff3020", glow: 0.8 });
  b.lamp("a", [0, 2.6, 3], "#f4f8ff", 0.8, 9, true);
  b.lamp("b", [0, 2.6, 8], "#f4f8ff", 0.8, 9, true);
  b.lamp("c", [0, 2.6, 13], "#f4f8ff", 0.8, 9, true);
  b.lamp("hall", [0, 2.6, 18], "#f4f8ff", 0.7, 7, true);
  b.lamp("cab", [0, 2.4, 21.3], "#ffe8c0", 0.6, 4, true).light.setEnabled(false);
  const colleague = b.figure(
    "colleague",
    [0, 0, 21.8],
    { skin: "#c4c8c0", cloth: "#303848", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 },
    false,
  );
  colleague.rotation.y = Math.PI;
  const desker = b.figure("desker", [2.6, 0, 7.3], { skin: "#b8bcb4", cloth: "#202020", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 }, false);
  desker.rotation.y = Math.PI / 2;

  return {
    custom: {
      printSheet: (g) => {
        g.audio?.play("rattle", { x: 4.4, y: 1, z: 15 }, 0.7);
        g.audio?.play("buzz", { x: 4.4, y: 1, z: 15 }, 0.5);
      },
    },
  };
};
