import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 駅裏の喫煙所。屋外の空き地（x=-6〜6, z=0〜18）の中央にガラス囲いのブース（x=-2〜2, z=8〜13）。
 * 灰皿 ash-1〜ash-3（ブース内）、ブースの扉 booth-door、人影 s1〜s3（ブース内）、back（背後）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const asphalt = b.mat("#303236");
  const sky = b.mat("#06080e");
  const glass = b.mat("#a0b8c8", { alpha: 0.2 });
  const frame = b.mat("#4a4e52");
  const ash = b.mat("#8a8a8a");
  b.room("lot", [0, 0, 9], 12, 18, 5, { floor: asphalt, wall: b.mat("#10141a"), ceiling: sky }, []);

  const g1 = b.box("glass-w", [0.05, 2.4, 5], [-2, 1.2, 10.5], glass);
  const g2 = b.box("glass-e", [0.05, 2.4, 5], [2, 1.2, 10.5], glass);
  const g3 = b.box("glass-n", [4, 2.4, 0.05], [0, 1.2, 13], glass);
  b.box("glass-s-l", [1.4, 2.4, 0.05], [-1.3, 1.2, 8], glass).isPickable = false;
  b.box("glass-s-r", [1.4, 2.4, 0.05], [1.3, 1.2, 8], glass).isPickable = false;
  b.box("booth-roof", [4.2, 0.1, 5.2], [0, 2.45, 10.5], frame, { collide: false });
  for (const g of [g1, g2, g3]) {
    g.isPickable = false;
  }
  b.door("booth-door", [-0.45, 0, 8], 0.9, 2.1, 0, glass, { locked: false, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.cylinder("ash-body-" + (i + 1), 0.9, 0.35, [-1.2 + i * 1.2, 0.45, 12.2], ash);
    b.sign("ash-" + (i + 1), ["灰皿　" + (i + 1)], [0.3, 0.15], [-1.2 + i * 1.2, 0.95, 12.0], Math.PI, { bg: "#e8e0c0", fg: "#222" });
  }
  b.sign("rule", ["喫煙所", "営業時間　５：００〜２３：００"], [1.4, 0.45], [0, 2.1, 7.9], Math.PI, { bg: "#e0e0d0", fg: "#222" });
  b.sign("start", ["駅裏", "← 改札"], [1.0, 0.3], [0, 2.2, 0.2], 0, { bg: "#2a4a7a", fg: "#fff" });

  b.lamp("lot", [0, 4.6, 4], "#ffe8c0", 0.6, 9, true);
  b.lamp("booth", [0, 2.3, 10.5], "#fff0d0", 0.5, 6, true);
  b.lamp("ember", [0, 1.0, 12.2], "#ff6a20", 0.6, 4, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  const s1 = b.figure("s1", [-1.4, 0, 11.4], { ...fig }, false);
  s1.rotation.y = Math.PI / 2;
  const s2 = b.figure("s2", [1.3, 0, 11.0], { ...fig, cloth: "#4a3a2a" }, false);
  s2.rotation.y = -Math.PI / 2;
  const s3 = b.figure("s3", [0, 0, 12.5], { ...fig, cloth: "#c8c8c0", longHair: true }, false);
  s3.rotation.y = Math.PI;
  b.figure("back", [0, 0, 2.5], { ...fig }, false);
  return {};
};
