import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「疏水の夜回り水門」の演出データ。
 * interact 連鎖、zone 発火、人影 sosui-sendou / sosui-sendou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sosui-torii-6i4z",
  title: "疏水の夜回り水門",
  intro: [
    "夜の疏水。",
    "水の滴る音が、反響する。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の疏水トンネル。水門を、点検する。", duration: 5 },
        { type: "objective", text: "水門を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suimon", label: "水門を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suimon" }, volume: 0.6 },
        { type: "subtitle", text: "水門の向こうで、舟底が、擦れる音。一回、一回、近づいている。", duration: 5 },
        { type: "objective", text: "水路柵を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "saku", label: "水路柵を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "saku" }, volume: 0.6 },
        { type: "subtitle", text: "柵に、笠が、引っかかっている。まだ、濡れて、冷たい。", duration: 5 },
        { type: "objective", text: "水位表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hyouji", label: "水位表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "hyouji" }, volume: 0.6 },
        { type: "subtitle", text: "水位表が、「平常」のまま、水面だけが、せり上がる。", duration: 5 },
        { type: "objective", text: "手漕ぎ舟を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fune", label: "手漕ぎ舟を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "fune" }, volume: 0.6 },
        { type: "subtitle", text: "舟の中に、誰かの足跡。水に、濡れた、素足の。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "水路の奥で、きい、きい、と、櫂の軋む音。舟は、一艘も、ないはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sosui-sendou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "水路の奥、舟の上に立つ、笠をかぶった船頭。顔のあるべき場所が、暗い。竿だけが、動いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sosui-sendou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sosui-sendou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sosui-sendou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水路から、船頭が、滑るように、迫る。笠の下の闇から、冷たい水が、ざあっと、浴びせられる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sosui-sendou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sosui-sendou2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "後ろの出口側の鉄扉が、水圧で、ぎい、と、閉まる。前から、櫂の音が、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sosui-sendou2", visible: true },
        { type: "move", target: "sosui-sendou2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sosui-sendou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sosui-sendou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sosui-sendou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "疏水の夜回り水門",
          text: "「のるかい」\n翌朝、疏水の見回り日誌には、あなたの筆跡で、「異常なし　舟に乗る」とあった。",
        },
      ],
    })),
  ],
};
