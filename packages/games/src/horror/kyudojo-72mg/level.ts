import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 弓道場。射場（z=0〜6）と矢道（x=-4〜4, z=6〜28）、突き当たりに安土（土手）と的 target。
 * 矢立 quiver（interact で矢を番える）、的 target、看板 count（矢の数）、人影 archer（的場の脇）、keeper（的の裏）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#a8855a");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#6a5038");
  const sand = b.mat("#8a7a58");
  b.room("shajo", [0, 0, 3], 8, 6, 3, { floor: wood, wall, ceiling: ceil }, ["n"]);
  b.box("shajo-front-l", [3.4, 3, 0.2], [-2.3, 1.5, 6], wall);
  b.box("shajo-front-r", [3.4, 3, 0.2], [2.3, 1.5, 6], wall);
  b.box("lintel", [1.2, 0.8, 0.2], [0, 2.6, 6], wall);
  b.room("yamichi", [0, 0, 17], 8, 22, 3, { floor: sand, wall: b.mat("#2a2a22"), ceiling: b.mat("#10141a") }, ["s"]);
  b.box("azuchi", [8, 2.2, 1.6], [0, 1.1, 27.2], b.mat("#4a3a28"));
  const t = b.box("target", [0.9, 0.9, 0.06], [0, 1.0, 26.35], b.mat("#e8e8d8"), { collide: false });
  b.register("target", t);
  b.box("target-ring", [0.45, 0.45, 0.08], [0, 1.0, 26.33], b.mat("#222"), { collide: false });
  b.box("quiver-body", [0.5, 0.9, 0.3], [-2.5, 0.45, 2], b.mat("#6a4a30"));

  b.sign("quiver", ["矢立", "矢　四本"], [0.5, 0.3], [-2.5, 1.2, 2.17], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("count", ["本日の的中", "０　／　０"], [1.0, 0.5], [0, 2.2, 5.9], 0, { bg: "#f0ecd8", fg: "#222" });
  b.sign("rule", ["射場　一人　ずつ", "矢取りは　射場が空いてから"], [1.4, 0.45], [3.95, 1.8, 3], -Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("shajo", [0, 2.7, 3], "#ffe8c0", 0.5, 8, true);
  b.lamp("target", [0, 2.4, 25], "#fff0c0", 0.7, 7, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#e8e8e0", hair: "#060606", eyes: "#000000", height: 1.0 };
  const a = b.figure("archer", [-3, 0, 14], { ...fig, cloth: "#202838" }, false);
  a.rotation.y = Math.PI;
  const k = b.figure("keeper", [0, 0, 26.6], { ...fig, cloth: "#202020", longHair: true }, false);
  k.rotation.y = Math.PI;
  return {};
};
