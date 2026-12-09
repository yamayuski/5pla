import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜間保育室。玄関ホール（z=0〜5）とお昼寝室（z=5〜15, x=-5〜5）。
 * 布団 lump-1〜lump-8、余分な布団 lump-9（最初は非表示）、名簿 roster、人影 kid（lump-9 の位置）、保育士 sensei。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#b89a6a");
  const wall = b.mat("#f0e4c8");
  const ceil = b.mat("#f4efe0");
  const futon = b.mat("#8ab4c8");
  const lumpM = b.mat("#d8a8b8");
  const door = b.mat("#d8b878");

  b.room("hall", [0, 0, 2.5], 5, 5, 2.6, { floor: wood, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("hn", "x", [0, 0, 5], 5, 2.6, [0, 1.0, 2.0], wall);
  b.door("nap-door", [-0.5, 0, 5], 1.0, 2.0, 0, door, { locked: false, interactive: false, open: true });
  b.room("nap", [0, 0, 10], 10, 10, 2.6, { floor: b.mat("#d8c498"), wall, ceiling: ceil }, ["s"]);
  b.box("shoebox", [3.0, 0.9, 0.4], [-1.2, 0.45, 0.4], door);
  b.box("slide", [1.4, 0.8, 1.2], [4.0, 0.4, 13.5], b.mat("#e8683c"));

  for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = -3 + col * 3;
    const z = 7.2 + row * 2.6;
    b.box("futon-" + (i + 1), [1.0, 0.1, 1.8], [x, 0.05, z], futon, { collide: false });
    const m = b.box("lump-" + (i + 1), [0.7, 0.3, 1.2], [x, 0.25, z + 0.1], lumpM, { collide: false });
    b.register("lump-" + (i + 1), m);
    if (i === 8) {
      m.setEnabled(false);
    }
  }
  b.sign("roster", ["本日のお預かり　８名", "お迎え　未　０名"], [1.4, 0.6], [0, 1.7, 14.95], 0, { bg: "#fff8e0", fg: "#3a2a1a" });
  b.sign("clock", ["午前　2:40", "おやすみのじかん"], [1.0, 0.4], [-4.95, 1.9, 9], Math.PI / 2, { bg: "#f8f0d0", fg: "#4a3a2a" });
  b.sign("sensei-board", ["当直　あなた一人", "保護者へ連絡済み"], [1.2, 0.4], [2.45, 1.6, 4.95], Math.PI, { bg: "#e8f4e0", fg: "#2a4a2a" });

  b.lamp("hall", [0, 2.4, 2.5], "#ffe8b8", 0.5, 7, true);
  b.lamp("nap", [0, 2.4, 10], "#ffd890", 0.35, 9, true);
  b.lamp("nap", [0, 2.4, 13.5], "#ffd890", 0.3, 7, true);

  const fig = { skin: "#c8c0b4", cloth: "#d8c8e8", hair: "#080808", eyes: "#000000", height: 0.8 };
  const kid = b.figure("kid", [0, 0, 7.1], { ...fig }, false);
  kid.rotation.y = Math.PI;
  const sens = b.figure("sensei", [4.0, 0, 5.8], { ...fig, height: 1.0, cloth: "#40583c", longHair: true }, false);
  sens.rotation.y = -Math.PI / 2;
  return {};
};
