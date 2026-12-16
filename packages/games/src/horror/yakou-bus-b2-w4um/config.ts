import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜行バスの最後列」の演出データ。
 * interact 連鎖、zone 発火、人影 yb-hito / yb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakou-bus-b2-w4um",
  title: "夜行バスの最後列",
  intro: [
    "夜の高速道路。",
    "エンジン音、寝息、ウインカー。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜行バスで、乗り継ぎ地へ向かう。消灯後の車内を確認する。", duration: 5 },
        { type: "objective", text: "座席を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "zaseki", label: "座席を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "zaseki" }, volume: 0.6 },
        { type: "subtitle", text: "座席のカバーに、濡れた手形。乗客は、全員、寝ているのに。", duration: 5 },
        { type: "objective", text: "網棚の荷物を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nimotsu", label: "網棚の荷物を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nimotsu" }, volume: 0.6 },
        { type: "subtitle", text: "網棚の荷物が、一つずつ、揺れて、通路に、落ちる。", duration: 5 },
        { type: "objective", text: "運賃表示器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hyouji", label: "運賃表示器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hyouji" }, volume: 0.6 },
        { type: "subtitle", text: "運賃表示器の行き先が、読めない地名に、変わる。", duration: 5 },
        { type: "objective", text: "運転席の仕切りを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shikiri", label: "運転席の仕切りを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shikiri" }, volume: 0.6 },
        { type: "subtitle", text: "運転席の仕切りの向こうから、「次は、終点」。運転手の声ではない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隣の席に置いた覚えのない、乗車券。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "最後列の窓際、フードの人影。さっきまで、空席だった。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "バスが急停止し、全座席の人影が、一斉に振り向く。最後列の乗客が、目の前の通路に、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yb-hito2", visible: false },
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
        { type: "lights", group: "yb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "非常口が開かない。バスが、見たことのない山道へ、入っていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yb-hito2", visible: true },
        { type: "move", target: "yb-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜行バスの最後列",
          text: "「ご乗車ありがとうございました」\n翌朝、バスは営業所に戻る。最後列に、あなたの鞄だけが、座っている。乗客名簿は、一人多い。",
        },
      ],
    })),
  ],
};
