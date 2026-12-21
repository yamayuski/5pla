import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「能舞台の楽屋」の演出データ。
 * interact 連鎖、zone 発火、人影 onryo-n / onryo-n2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "noh-gakuya-omote-0isk",
  title: "能舞台の楽屋",
  intro: [
    "夜の能楽堂。",
    "遠くで、笛が、一音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の能楽堂。楽屋の面を、片づける。", duration: 5 },
        { type: "objective", text: "面箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "menbako", label: "面箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "menbako" }, volume: 0.6 },
        { type: "subtitle", text: "面箱の面が、一つ、多い。多い面は、あなたの顔に、似ている。", duration: 5 },
        { type: "objective", text: "鏡台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyoudai", label: "鏡台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kyoudai" }, volume: 0.6 },
        { type: "subtitle", text: "鏡台の鏡に、面をつけた人が、映る。振り向くと、誰もいない。鏡の中だけ、近づく。", duration: 5 },
        { type: "objective", text: "装束掛けを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shouzoku", label: "装束掛けを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shouzoku" }, volume: 0.6 },
        { type: "subtitle", text: "装束が、ひとりでに、揺れる。袖が、あなたの方へ、伸びる。", duration: 5 },
        { type: "objective", text: "鼓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsuzumi", label: "鼓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsuzumi" }, volume: 0.6 },
        { type: "subtitle", text: "鼓が、鳴る。誰も、打っていないのに、三つ、間を置いて、また、三つ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "舞台の板が、きゅう、と、鳴る。すり足の、音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "onryo-n", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "楽屋の暗がりに、白い装束の人影。般若の面を、つけ、舞の形のまま、止まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "onryo-n", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "onryo-n", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "onryo-n2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "面箱の面が、一斉に、飛び出す。般若の面の人影が、金切り声と共に、あなたに、掴みかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "onryo-n2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "onryo-n2", visible: false },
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
        { type: "lights", group: "nh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "楽屋の襖が、一枚ずつ、閉まる。舞台の方から、謡の声が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "onryo-n2", visible: true },
        { type: "move", target: "onryo-n2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "onryo-n2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onryo-n2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onryo-n2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "能舞台の楽屋",
          text: "「もう、おそい」\n翌朝、面箱の面は、一つ、足りなかった。舞台には、面を外した後の、あなたの靴が、揃えて、あった。",
        },
      ],
    })),
  ],
};
