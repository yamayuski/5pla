import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山の神社の参道（x=-2〜2, z=0〜46）。両側は竹藪の壁。z=3 に戻れなくなる門 path-gate、z=4 に百度石 stone と残り回数 count-a/b/c、
 * 石灯籠 5 基（z=8, 16, 24, 32, 40、灯り group l1〜l5、looktarget lantern-1〜5）、突き当たり z=46 に拝殿 shrine と扉 shrine-door、中に miko。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const gravel = b.mat("#4a4842");
  const bamboo = b.mat("#1c2a1c");
  const stoneMat = b.mat("#6a6a66");
  const wood = b.mat("#4a2a1a");
  const red = b.mat("#8a1a14");

  b.box("path", [4, 0.2, 48], [0, -0.1, 23], gravel);
  for (const sx of [-1, 1]) {
    b.box(`bamboo-wall-${sx}`, [0.6, 5, 48], [sx * 2.3, 2.5, 23], bamboo);
    for (let z = 2; z < 46; z += 3) {
      b.box(`stalk-${sx}-${z}`, [0.1, 5, 0.1], [sx * 1.9, 2.5, z + (sx > 0 ? 0.7 : 0)], bamboo, { collide: false });
    }
  }
  b.box("end-wall-back", [4.6, 5, 0.4], [0, 2.5, 51], bamboo, { collide: false });
  b.box("start-wall", [4.6, 5, 0.4], [0, 2.5, -1], bamboo);
  b.box("torii-l", [0.25, 3.2, 0.25], [-1.6, 1.6, 6], red);
  b.box("torii-r", [0.25, 3.2, 0.25], [1.6, 1.6, 6], red);
  b.box("torii-top", [4.0, 0.3, 0.3], [0, 3.2, 6], red, { collide: false });
  b.door("path-gate", [-2, 0, 3], 4, 2.4, 0, wood, { open: true, interactive: false });
  const stone = b.box("stone", [0.6, 1.0, 0.4], [-1.0, 0.5, 4.2], stoneMat);
  b.register("stone", stone);
  b.sign("count-a", ["百度石", "あと  百度"], [0.55, 0.4], [-1.0, 0.7, 3.98], Math.PI, { bg: "#2a2a28", fg: "#e8e0c0", glow: 0.3 });
  const countB = b.sign("count-b", ["百度石", "あと  三度"], [0.55, 0.4], [-1.0, 0.7, 3.97], Math.PI, { bg: "#2a2a28", fg: "#ffa060", glow: 0.5 });
  const countC = b.sign("count-c", ["百度石", "あと  零度"], [0.55, 0.4], [-1.0, 0.7, 3.96], Math.PI, { bg: "#200808", fg: "#ff4030", glow: 0.7 });
  countB.setEnabled(false);
  countC.setEnabled(false);
  b.sign("notice", ["参拝のしおり", "灯籠は 見つめぬこと", "振り返らぬこと"], [0.8, 0.6], [1.5, 1.5, 4.5], -Math.PI / 2, { bg: "#e8e0c8", fg: "#2a1a0a", glow: 0.2 });
  for (const [i, z] of [8, 16, 24, 32, 40].entries()) {
    const n = i + 1;
    const lan = b.box(`lantern-${n}`, [0.5, 1.4, 0.5], [1.2, 0.7, z], stoneMat);
    b.register(`lantern-${n}`, lan);
    b.lamp(`l${n}`, [1.2, 1.2, z], "#ffb860", 0.9, 9, true);
  }
  b.box("shrine", [5, 3.5, 3], [0, 1.75, 48.5], wood);
  b.box("shrine-roof", [6.4, 0.5, 4], [0, 3.8, 48.5], red, { collide: false });
  b.door("shrine-door", [-0.9, 0, 46.98], 1.8, 2.3, 0, b.mat("#6a3a22"), { interactive: false });
  b.box("shrine-in", [3, 3, 2], [0, 1.5, 48], b.mat("#08060a"), { collide: false });
  const miko = b.figure("miko", [0, 0, 47.9], { skin: "#d8d4cc", cloth: "#e8e4e0", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  miko.rotation.y = Math.PI;
  return {};
};
