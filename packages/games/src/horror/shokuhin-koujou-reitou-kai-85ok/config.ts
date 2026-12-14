import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「冷凍倉庫の棚卸し」の演出データ。
 * interact 連鎖、zone 発火、人影 reitou-hito / reitou-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokuhin-koujou-reitou-kai-85ok",
  title: "冷凍倉庫の棚卸し",
  intro: [
    "冷凍倉庫の庫内。",
    "冷気の唸り。",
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
        { type: "subtitle", text: "冷凍倉庫。棚卸しを、行う。", duration: 5 },
        { type: "objective", text: "冷凍ケースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "case", label: "冷凍ケースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "case" }, volume: 0.6 },
        { type: "subtitle", text: "ケースの在庫を数える。千二十四。もう一度。千二十五。一つだけ、人の指の形。", duration: 5 },
        { type: "objective", text: "ハンディ端末を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "handy", label: "ハンディ端末を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "handy" }, volume: 0.6 },
        { type: "subtitle", text: "ハンディ端末に、「在庫　あなた」と、表示。数量は、一。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "温度計が、マイナス二十度から、じわじわ、マイナス四十度へ。吐息が、凍り付く。", duration: 5 },
        { type: "objective", text: "肉のコンテナを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "box", label: "肉のコンテナを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "box" }, volume: 0.6 },
        { type: "subtitle", text: "肉のコンテナの霜に、手形。内側から、押された、小さな手。", duration: 5 },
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
        { type: "subtitle", text: "扉の内側で、どん、どん、と、叩く音。あなたは、扉の内側に、いるのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "reitou-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "霜だらけのラックの陰、防寒着の人影。まつ毛まで、凍っている。吐く息が、白くない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "reitou-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "reitou-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "reitou-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "庫内の灯りが、明滅。凍った人影が、目前に。口から、氷柱のような、歯が、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "reitou-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "reitou-hito2", visible: false },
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
        { type: "lights", group: "rt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "冷凍庫の重い扉が、ごう、と、閉まる。内側の開放ハンドルが、霜で、固まる。通路の先に、人の形の、霜の柱。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "reitou-hito2", visible: true },
        { type: "move", target: "reitou-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "reitou-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reitou-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reitou-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "冷凍倉庫の棚卸し",
          text: "「しばらく、そこで、ひえてて」\n翌朝、棚卸しの在庫表に、あなたの名前と、肉体、一体、の文字。冷凍ケースの霜の中で、あなたは、まだ、瞬きをしていた。",
        },
      ],
    })),
  ],
};
