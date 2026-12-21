import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い住宅街の玄関先と廊下（x=-1.5〜1.5, z=0〜10）。調査票の束 chousa, 下駄箱 geta, 柱時計 tokei, 仏壇 butsu, 奥の襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a70");
  const wall = b.mat("#aa9a80");
  const ceil = b.mat("#4a3a28");
  b.room("ks", [0, 0, 5.0], 3, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("chousa", b.box("chousa", [0.4, 0.3, 0.1], [-1.2, 0.9, 1.5], b.mat("#f0f0e0")));
  b.register("geta", b.box("geta", [1.0, 0.5, 0.4], [1.0, 0.25, 3], b.mat("#5a4028")));
  b.register("tokei", b.box("tokei", [0.4, 1.6, 0.3], [-1.3, 0.8, 6], b.mat("#4a3020")));
  b.register("butsu", b.box("butsu", [0.9, 1.2, 0.5], [1.0, 0.6, 8.2], b.mat("#201008")));
  b.sign("ks-s", ["世帯", "世帯人員　三名　（本日確認）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#403020", fg: "#f0e8d0" });
  b.lamp("ks", [0, 2.4, 3.0], "#ffe0b0", 0.09, 6, true);
  b.lamp("ks", [0, 2.4, 7.0], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
