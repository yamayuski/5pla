import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「公園の滑り台の頂上」の演出データ。
 * interact 連鎖、zone 発火、人影 koen-hito / koen-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouhai-koen-suberidai-yoru-xu30",
  title: "公園の滑り台の頂上",
  intro: [
    "夜の児童公園。",
    "ブランコの軋み。",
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
        { type: "subtitle", text: "夜の公園。散歩の、途中。", duration: 5 },
        { type: "objective", text: "滑り台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suberidai", label: "滑り台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "suberidai" }, volume: 0.6 },
        { type: "subtitle", text: "滑り台の滑走面に、濡れた、小さな、足跡。登った形跡は、ない。降りる形だけ。", duration: 5 },
        { type: "objective", text: "ブランコを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "buranko", label: "ブランコを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "buranko" }, volume: 0.6 },
        { type: "subtitle", text: "ブランコの座面が、まだ、温かい。さっきまで、座っていた、誰かの、体温。", duration: 5 },
        { type: "objective", text: "砂場を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sunaba", label: "砂場を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "sunaba" }, volume: 0.6 },
        { type: "subtitle", text: "砂場に、山。トンネルの穴から、小さな、手が、ひらひら、振っている。", duration: 5 },
        { type: "objective", text: "公園の時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "公園の時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "公園の時計の針が、止まっている。針の先に、小さな、黒い、人影が、乗っている。", duration: 5 },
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
        { type: "subtitle", text: "きい、きい、と、ブランコの軋み。風は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "koen-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブランコの影、小柄な人影。ゆっくり、前後に、揺れている。漕いでいる様子は、ない。鎖の軋みだけが、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "koen-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "koen-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "koen-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ブランコが、止まる。人影が、ふっと、消え、次の瞬間、あなたの背後で、滑り台を、滑り降りる音。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "koen-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "koen-hito2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "公園の街灯が、一本ずつ、消える。出入口の柵が、ぎい、と、閉まる。滑り台の上から、笑い声が、降ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "koen-hito2", visible: true },
        { type: "move", target: "koen-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "koen-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "koen-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "koen-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "公園の滑り台の頂上",
          text: "「つぎは、おにいちゃんの、ばん」\n翌朝、公園の滑り台の滑走面に、大人用の靴が、一足。砂場の山の下から、あなたの鞄の、持ち手が、のぞいていた。",
        },
      ],
    })),
  ],
};
