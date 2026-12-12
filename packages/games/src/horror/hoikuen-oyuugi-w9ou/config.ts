import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保育園のお遊戯室」の演出データ。
 * interact 連鎖、zone 発火、人影 oshiire-k / oshiire-k2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikuen-oyuugi-w9ou",
  title: "保育園のお遊戯室",
  intro: [
    "閉園後の保育園。",
    "遠くで、子供の笑い声。",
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
        { type: "subtitle", text: "閉園後の保育園。お遊戯室を、戸締まりする。", duration: 5 },
        { type: "objective", text: "積み木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsumiki", label: "積み木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsumiki" }, volume: 0.6 },
        { type: "subtitle", text: "積み木が、一段、高くなっている。一番上に、赤い積み木。誰の手も、届かない高さ。", duration: 5 },
        { type: "objective", text: "滑り台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suberi", label: "滑り台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suberi" }, volume: 0.6 },
        { type: "subtitle", text: "滑り台の上に、小さな靴。履き主は、いない。靴は、ゆっくり、滑り下りてくる。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "piano2", label: "ピアノを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "piano2" }, volume: 0.6 },
        { type: "subtitle", text: "ピアノの鍵盤が、一つ、押される。「かごめかごめ」の、最初の音。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の園児の絵。全員の顔が、黒く塗られ、中央に、あなたの似顔絵。", duration: 5 },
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
        { type: "subtitle", text: "どこかで、小さな足音。ぺたぺた、と、素足で、走る音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oshiire-k", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "押し入れの前に、小さな影。園児服。後ろを向いたまま、ゆっくり、数を数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oshiire-k", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oshiire-k", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oshiire-k2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "積み木が、一斉に崩れる。押し入れの襖が、全て、開き、無数の子供の顔が、同時に、笑う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oshiire-k2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oshiire-k2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "お遊戯室の襖が、全て、閉まる。「もういいかい」と、小さな声が、四方から、響く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oshiire-k2", visible: true },
        { type: "move", target: "oshiire-k2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oshiire-k2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oshiire-k2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oshiire-k2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保育園のお遊戯室",
          text: "「みいつけた」\n翌朝、お遊戯室の積み木は、きれいに片づいていた。ひとつだけ、あなたの背丈に、積まれていた。",
        },
      ],
    })),
  ],
};
