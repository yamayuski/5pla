import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「吊り橋の渡り板」の演出データ。
 * interact 連鎖、zone 発火、人影 tabibito / tabibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuribashi-toge-4lc8",
  title: "吊り橋の渡り板",
  intro: [
    "山奥の吊り橋。",
    "谷底で、水の音。",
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
        { type: "subtitle", text: "山奥の吊り橋。渡り板を、数えながら、進む。", duration: 5 },
        { type: "objective", text: "橋の板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ita", label: "橋の板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ita" }, volume: 0.6 },
        { type: "subtitle", text: "板を数える。後ろを振り返ると、渡った板が、一枚ずつ、外れて、落ちていく。", duration: 5 },
        { type: "objective", text: "ロープを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "rope", label: "ロープを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rope" }, volume: 0.6 },
        { type: "subtitle", text: "ロープに、手形の湿り。上へ、向かって、続いている。", duration: 5 },
        { type: "objective", text: "案内の看板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "annai2", label: "案内の看板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "annai2" }, volume: 0.6 },
        { type: "subtitle", text: "案内の看板の「四十枚」が、「四十一」に、塗り替えられている。", duration: 5 },
        { type: "objective", text: "谷底を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tani", label: "谷底を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tani" }, volume: 0.6 },
        { type: "subtitle", text: "谷底から、声。「飛び降りれば、楽」。自分の声だった。", duration: 5 },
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
        { type: "subtitle", text: "足元で、板が、ぎい、と鳴る。谷底から、風が、吹き上げた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tabibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "橋の向こうの端に、登山姿の人影。こちらへ、渡らず、ロープを、揺らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tabibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tabibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tabibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "橋全体が、一気に大きく揺れる。落ちたはずの板が、下から、無数の手に、押し上げられる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tabibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tabibito2", visible: false },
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
        { type: "lights", group: "tr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "橋が、揺れる。後ろの板が、全て、消える。残る板は、あと、三枚。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tabibito2", visible: true },
        { type: "move", target: "tabibito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tabibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "吊り橋の渡り板",
          text: "「あと、一枚」\n翌朝、吊り橋の板は、四十一枚になっていた。真ん中の一枚の裏に、あなたの名前が、墨で、書かれていた。",
        },
      ],
    })),
  ],
};
