import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「交番の留置スペース」の演出データ。
 * interact 連鎖、zone 発火、人影 hitokage / hitokage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keisatsu-ryuuchi-1bj8",
  title: "交番の留置スペース",
  intro: [
    "深夜の交番。",
    "遠くで、パトカーのサイレン。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "夜勤の交番。拾得物を、整理する。", duration: 5 },
        { type: "objective", text: "通報メモを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "memo2", label: "通報メモを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "memo2" }, volume: 0.6 },
        { type: "subtitle", text: "通報メモが、増えている。通報内容は、全て、「誰かが、見ている」。", duration: 5 },
        { type: "objective", text: "拾得物の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shutoku", label: "拾得物の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shutoku" }, volume: 0.6 },
        { type: "subtitle", text: "拾得物の棚に、あなたの財布。届け出た人の名前も、あなた。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen12", label: "無線を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen12" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、息遣い。「今、交番の、前にいる」。", duration: 5 },
        { type: "objective", text: "巡回表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "junkai2", label: "巡回表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "junkai2" }, volume: 0.6 },
        { type: "subtitle", text: "巡回表の最後の欄に、あなたの名前。時刻は、「現在」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "交番の電話が、鳴る。取ると、すぐ、切れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hitokage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "交番の外の暗がりに、人影。引き戸のガラスに、顔を押し当てて、中を、じっと、覗いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hitokage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hitokage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hitokage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "交番の引き戸が、一気に、開く。ずぶ濡れの人影が、無数、押し入って、あなたを、取り囲む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hitokage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hitokage2", visible: false },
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
        { type: "lights", group: "kr3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "交番の外の足音が、引き戸の前で、止まる。ガラスを、静かに、叩く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hitokage2", visible: true },
        { type: "move", target: "hitokage2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hitokage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitokage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitokage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "交番の留置スペース",
          text: "「すみません、道を、聞きたいんですが」\n翌朝、交番は無人だった。通報メモの最後の一枚に、「解決済み」と、あなたの筆跡で書かれていた。",
        },
      ],
    })),
  ],
};
