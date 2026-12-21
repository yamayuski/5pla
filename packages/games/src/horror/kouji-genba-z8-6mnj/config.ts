import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「工事現場の仮設エレベーター」の演出データ。
 * interact 連鎖、zone 発火、人影 kj-hito / kj-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouji-genba-z8-6mnj",
  title: "工事現場の仮設エレベーター",
  intro: [
    "夜の建設現場。",
    "風、鉄骨の軋み、遠い車の音。",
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
        { type: "subtitle", text: "夜間の工事現場。見回りで、仮設エレベーターに乗る。", duration: 5 },
        { type: "objective", text: "仮設エレベーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "elev", label: "仮設エレベーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "elev" }, volume: 0.6 },
        { type: "subtitle", text: "足場の鉄パイプが、風もないのに、鳴る。上から、下へ、順に。", duration: 5 },
        { type: "objective", text: "足場を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ashiba", label: "足場を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "ashiba" }, volume: 0.6 },
        { type: "subtitle", text: "資材の下から、安全靴が、片方、のぞく。", duration: 5 },
        { type: "objective", text: "資材を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shizai", label: "資材を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shizai" }, volume: 0.6 },
        { type: "subtitle", text: "工程表。完了予定の欄に、あなたの名前と、明日の日付。", duration: 5 },
        { type: "objective", text: "工程表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "koutei", label: "工程表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "koutei" }, volume: 0.6 },
        { type: "subtitle", text: "エレベーターの扉が、勝手に開く。誰も、乗っていない。", duration: 5 },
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
        { type: "subtitle", text: "階数表示が、下りているのに、数字が増えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kj-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "足場の隙間。ヘルメットの人影が、手を振って、こちらへ、助けを求めている。影が、地面に、落ちていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kj-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kj-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kj-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "足場が崩れ、ヘルメットの人影が、頭から落ちてきて、地面ぎりぎりで止まり、目を、合わせる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kj-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kj-hito2", visible: false },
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
        { type: "lights", group: "kj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段の扉が、閉ざされる。エレベーターの扉が、開き、足音が、中から、降りてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kj-hito2", visible: true },
        { type: "move", target: "kj-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kj-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kj-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kj-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "工事現場の仮設エレベーター",
          text: "「本日の作業は、終了です」\n翌朝、無災害記録の看板は、「ゼロ日」に更新される。安全帯のフックが、一つ、地上に、残っている。",
        },
      ],
    })),
  ],
};
