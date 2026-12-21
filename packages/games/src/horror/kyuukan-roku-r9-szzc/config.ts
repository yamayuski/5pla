import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃校舎の宿直日誌」の演出データ。
 * interact 連鎖、zone 発火、人影 kk-hito / kk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuukan-roku-r9-szzc",
  title: "廃校舎の宿直日誌",
  intro: [
    "夜の廃校舎。",
    "床板の軋み、遠いチャイム。",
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
        { type: "subtitle", text: "宿直の初日。日誌を、開く。", duration: 5 },
        { type: "objective", text: "宿直日誌を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nisshi", label: "宿直日誌を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "掛け時計の針が、ゆっくり、逆に回る。", duration: 5 },
        { type: "objective", text: "掛け時計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tokei", label: "掛け時計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "傘立ての傘が、一本、ひとりでに、開く。", duration: 5 },
        { type: "objective", text: "傘立てを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kasatate", label: "傘立てを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "kasatate" }, volume: 0.6 },
        { type: "subtitle", text: "理科室の戸の中から、フラスコの割れる音。", duration: 5 },
        { type: "objective", text: "理科室の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rika", label: "理科室の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "rika" }, volume: 0.6 },
        { type: "subtitle", text: "遠くの教室で、出席を取る、声。", duration: 5 },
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
        { type: "subtitle", text: "最新の行。「午後十時、異常なし」。署名は、あなたの筆跡。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たり、詰襟の人影。宿直日誌を、胸に抱え、あなたと同じ歩調で、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "校内放送のチャイムが、爆音で鳴り、人影が、日誌を、あなたの顔に、叩きつけて、覆いかぶさる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kk-hito2", visible: false },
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
        { type: "subtitle", text: "昇降口の戸が、錆びた音で、閉まる。廊下の灯りが、奥から、順に、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kk-hito2", visible: true },
        { type: "move", target: "kk-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃校舎の宿直日誌",
          text: "「出席番号、一番」\n翌朝、宿直日誌の最終頁に、あなたの出席が、記録されている。備考欄は、「欠席なし」。",
        },
      ],
    })),
  ],
};
