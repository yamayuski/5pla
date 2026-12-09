import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「的の裏」の演出データ。
 * 照明 group shajo/target、的 target、矢立 quiver、人影 archer / keeper。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyudojo-72mg",
  title: "的の裏",
  intro: [
    "夜の弓道場。静かな矢道の先に、的がある。",
    "矢は四本。一射ずつ、息を整えて射る。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 20] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "夜の弓道場。静まりかえった矢道の先に、的が白く浮かんでいる。", duration: 5 },
        { type: "objective", text: "矢立から矢を取り、的を射る（E）" },
      ],
    },
    {
      id: "shot1",
      when: { type: "interact", target: "quiver", label: "矢を番える", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: { node: "target" }, volume: 0.5 },
        { type: "lights", group: "target", on: true },
        { type: "subtitle", text: "ヒュッ。……タン。的の裏で、矢を抜く音が、返ってきた。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "count",
      when: { type: "interact", target: "count", label: "的中数を見る", maxDistance: 3 },
      requires: ["shot1"],
      actions: [
        { type: "subtitle", text: "０／０。射てば、増えるはずの数字が、ずっと動かない。", duration: 5 },
      ],
    },
    {
      id: "voice",
      when: { type: "time", at: 75 },
      requires: ["shot1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "target" }, volume: 0.5 },
        { type: "subtitle", text: "「……いち、……に、……さん」。的の裏から、矢を数える声。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "shot2",
      when: { type: "interact", target: "quiver", label: "二射目を射る", maxDistance: 3 },
      requires: ["shot1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "target" }, volume: 0.7 },
        { type: "subtitle", text: "タン。的の裏から、「……よん」。矢は、あと二本のはず。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "archer",
      when: { type: "time", at: 125 },
      actions: [
        { type: "visible", target: "archer", visible: true },
        { type: "subtitle", text: "矢道の脇に、弓を構えた人影。的ではなく、こちらを向いている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "archer-move",
      when: { type: "lookAway", target: "archer", minAngleDeg: 60 },
      requires: ["archer"],
      actions: [
        { type: "move", target: "archer", to: [-1.5, 0, 9], duration: 5 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "shajo", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "射場の灯りが落ちた。的の白だけが、暗闇に浮かぶ。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "keeper",
      when: { type: "after", trigger: "dark", delay: 4 },
      actions: [
        { type: "visible", target: "keeper", visible: true },
        { type: "subtitle", text: "的の後ろに、人が立っている。矢を、束にして握りしめて。", duration: 5 },
        { type: "heartbeat", bpm: 122 },
        { type: "objective", text: "最後の一射を射る" },
      ],
    },
    {
      id: "last",
      when: { type: "interact", target: "quiver", label: "最後の一射を射る", maxDistance: 3 },
      requires: ["dark"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "thud", at: { node: "target" }, volume: 1.0 },
        { type: "move", target: "keeper", to: [0, 0, 18], duration: 0.8 },
        { type: "visible", target: "archer", visible: true },
        { type: "move", target: "archer", to: [-1, 0, 7], duration: 0.8 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "放った矢が、的ではなく、人の胸に、深く、刺さった。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark", delay: 36 },
      unless: ["last", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "keeper", to: [0, 0, 18], duration: 2 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keeper", maxAngleDeg: 25, maxDistance: 22 },
      requiresAny: ["last", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "的の裏",
          text: "翌朝、的の裏から、四本の矢が見つかった。\nどれも、射場の側から、的を貫いて、あなたの方へ向かって、突き刺さっていた。",
        },
      ],
    })),
  ],
};
