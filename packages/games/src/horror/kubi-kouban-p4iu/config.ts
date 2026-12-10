import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「交番の夜勤」の演出データ。
 * 落とし物台帳 otoshi → junkai → musen7 → keiji2 の interact 連鎖、zone 発火の赤色灯、人影 shounen / keikan、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kubi-kouban-p4iu",
  title: "交番の夜勤",
  intro: [
    "無人の交番の夜。",
    "遠くで、パトカーの、サイレン。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.045, 0.055], density: 0.03 },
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
        { type: "subtitle", text: "無人の交番。夜勤の巡回連絡簿を、まとめる。", duration: 5 },
        { type: "objective", text: "落とし物台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "otoshi", label: "落とし物台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "otoshi" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の最後。「遺失物：あなた。拾得場所：この交番」。届出人は、空欄。", duration: 5 },
        { type: "objective", text: "巡回表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "junkai", label: "巡回表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junkai" }, volume: 0.6 },
        { type: "subtitle", text: "巡回表。全てのルートが、交番に戻って、終わっている。出発者は、空欄。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen7", label: "無線を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen7" }, volume: 0.6 },
        { type: "subtitle", text: "無線。「巡査、応答せよ」。答えると、「あなたは、落とし物です」。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiji2", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keiji2" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の尋ね人。顔写真が、あなた。「発見次第、保管してください」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "交番の赤色灯が、回り始める。無線が、全局から、同じ声を、流す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shounen", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "交番の外に、子供。落とし物を、握りしめて、並んでいる。拾ったのは、あなたの、帽子。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shounen", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shounen", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "keikan", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "交番の裏から、制服の警官。顔に、遺失物の札。「落とし物、届けます」と、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "keikan", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "keikan", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "交番の戸が、勝手に、開く。足音が、一つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "keikan", visible: true },
        { type: "move", target: "keikan", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keikan", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keikan" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keikan" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "交番の夜勤",
          text: "「落とし物、確かに、保管します」\n翌朝、交番の遺失物保管棚に、あなたの鞄が、一つ。保管期限の欄には、「永久」と、書かれていた。",
        },
      ],
    })),
  ],
};
