import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「民宿の襖、九枚目」の演出データ。
 * 布団 futon → fusuma → toko → andon2 の interact 連鎖、zone 発火の行灯減光、人影 guest / nine、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "minshuku-fusuma-d8va",
  title: "民宿の襖、九枚目",
  intro: [
    "古い民宿の夜。",
    "柱の軋みと、虫の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.06, 0.05, 0.04], density: 0.025 },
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
        { type: "subtitle", text: "民宿の大広間。布団を敷いて、襖を数える。八枚。", duration: 5 },
        { type: "objective", text: "布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "敷いた覚えのない布団が、もう一組、枕を並べて。人型に、へこんでいる。", duration: 5 },
        { type: "objective", text: "襖を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fusuma", label: "襖を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fusuma" }, volume: 0.6 },
        { type: "subtitle", text: "襖の数を、数え直す。九枚。九枚目の引き手だけ、内側に、付いている。", duration: 5 },
        { type: "objective", text: "床の間を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "toko", label: "床の間を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "toko" }, volume: 0.6 },
        { type: "subtitle", text: "床の間の掛け軸が、今夜は、白紙。昨夜の宿帳の絵が、あなたの寝姿。", duration: 5 },
        { type: "objective", text: "行灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "andon2", label: "行灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "andon2" }, volume: 0.6 },
        { type: "subtitle", text: "行灯の影が、八枚の襖に、映る。九つ目の影だけ、あなたの方に、傾いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "行灯が、ふっと、細くなる。襖が、順に、軋んで、開く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "guest", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "襖の隙間に、先客。正座のまま、あなたの寝顔を、見ていた顔。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "guest", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "guest", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nine", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "九枚目の襖の奥から、細い手が、畳を這う。指の数が、数えるたびに、違う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nine", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nine", visible: false },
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
        { type: "lights", group: "mnk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "畳を擦る音が、襖の奥から、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mnk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nine", visible: true },
        { type: "move", target: "nine", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nine", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nine" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nine" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "民宿の襖、九枚目",
          text: "「おはようございます。朝食の時間です」\n翌朝、女将が襖を開けると、布団は二組、並んで敷かれていた。どちらにも、人のへこみがあり、一組は、まだ、温かかった。",
        },
      ],
    })),
  ],
};
