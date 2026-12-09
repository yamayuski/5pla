import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「柔道場の寝技」の演出データ。
 * 神棚 kamidana / 雑巾 bucket / 稽古着 kake の interact 連鎖、人影 judoka / senior、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "judo-dojo-2krc",
  title: "柔道場の寝技",
  intro: [
    "夜の町道場。",
    "畳の匂いと、冷たい静けさが、満ちている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の町の柔道場。先代の師範に頼まれた、畳の雑巾がけと、神棚への一礼。", duration: 5 },
        { type: "objective", text: "神棚に一礼する" },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "kamidana", label: "神棚に一礼する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "kamidana" }, volume: 0.5 },
        { type: "subtitle", text: "礼をしたとき、道場の中で、誰かが、一緒に、礼をした気配。", duration: 5 },
        { type: "objective", text: "雑巾がけを始める" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bucket", label: "雑巾を絞る", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "拭いた畳に、人の背中の形の跡が、浮かんだ。まだ、温かい。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "j1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "judoka", visible: true },
        { type: "sound", sound: "thud", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "畳の中央に、柔道着の人。投げられた格好で、仰向けに、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "j1-gone",
      when: { type: "lookAway", target: "judoka", minAngleDeg: 70 },
      requires: ["j1"],
      actions: [
        { type: "visible", target: "judoka", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "k2",
      when: { type: "interact", target: "kake", label: "稽古着を見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kake" }, volume: 0.6 },
        { type: "subtitle", text: "掛けてあるのは、八着。濡れているのが、一着だけ。胸の名札は、あなたの苗字。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "senior", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁際に、黒帯の人。正座して、あなたの、足元の畳を、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "senior", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "senior", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "dojo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "畳が、一斉に、踏み鳴らされた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dojo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "senior", visible: true },
        { type: "move", target: "senior", to: [5.2, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "senior", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "senior" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "senior" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "柔道場の寝技",
          text: "「一本」\n翌朝、道場の畳には、あなたの背中の形の湿った跡が、広い範囲に、くっきり残っていた。",
        },
      ],
    })),
  ],
};
