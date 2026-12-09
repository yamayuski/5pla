import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 薪小屋（x=-3〜3, z=0〜12）。入口（z=0）、両側に薪棚 pile-l / pile-r（段 row-1〜row-5）、奥に斧と切り株 stump。
 * 薪の山 log-pile（registered）、行の看板 count、人影 woodcutter（切り株の向こう）、hand（薪の隙間）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#6a4a2a");
  const log = b.mat("#a0784a");
  const dark = b.mat("#2a1e14");
  b.room("shed", [0, 0, 6], 6, 12, 2.6, { floor: b.mat("#4a3828"), wall: wood, ceiling: dark }, []);
  for (let i = 0; i < 5; i++) {
    b.box("row-l-" + i, [1.0, 0.35, 8], [-2.3, 0.2 + i * 0.4, 6], log);
    const r = b.box("row-r-" + i, [1.0, 0.35, 8], [2.3, 0.2 + i * 0.4, 6], log);
    if (i === 4) {
      b.register("pile-top", r);
    }
  }
  b.cylinder("stump", 0.6, 0.8, [0, 0.3, 10], log);
  b.box("axe", [0.1, 0.5, 0.05], [0, 0.85, 10], b.mat("#6a6a6a"), { collide: false });
  b.door("shed-door", [-0.45, 0, 0.1], 0.9, 2.0, 0, wood, { locked: false, interactive: false, open: true });

  b.sign("count", ["薪　四段", "取り出し　三本まで"], [0.8, 0.4], [-0.5, 1.5, 0.3], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("pile-sign", ["奥の段"], [0.4, 0.2], [1.78, 1.9, 8], -Math.PI / 2, { bg: "#d8d0b0", fg: "#222" });
  b.sign("note", ["山荘　朝まで　薪　十本"], [1.0, 0.3], [0, 2.2, 11.95], Math.PI, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("shed", [0, 2.4, 3], "#ffd890", 0.4, 7, true);
  b.lamp("shed", [0, 2.4, 9], "#ffd890", 0.4, 7, true);

  const fig = { skin: "#a8a49c", cloth: "#4a3a2a", hair: "#060606", eyes: "#000000", height: 1.0 };
  const w = b.figure("woodcutter", [0, 0, 11.2], { ...fig }, false);
  w.rotation.y = Math.PI;
  const h = b.figure("hand", [1.7, 0, 8.5], { ...fig, height: 0.6 }, false);
  void h;
  return {};
};
