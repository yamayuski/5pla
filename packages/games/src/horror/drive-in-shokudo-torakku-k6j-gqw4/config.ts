import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ドライブインの深夜食堂」の演出データ。
 * interact 連鎖、zone 発火、人影 dn-hito / dn-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "drive-in-shokudo-torakku-k6j-gqw4",
  title: "ドライブインの深夜食堂",
  intro: [
    "深夜のドライブイン。",
    "トラックの、アイドリング。",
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
        { type: "subtitle", text: "国道沿いの深夜食堂。夕食を、とる。", duration: 5 },
        { type: "objective", text: "食券機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shokken", label: "食券機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shokken" }, volume: 0.6 },
        { type: "subtitle", text: "食券機。全部のボタンが、「売切」。ひとつだけ、「あなた」。", duration: 5 },
        { type: "objective", text: "テーブルを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "table", label: "テーブルを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "table" }, volume: 0.6 },
        { type: "subtitle", text: "テーブルの湯のみ。冷たいお茶。底に、髪の毛の、渦。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外のトラック。運転席に、人影。ライトが、全部、こちらを、照らす。", duration: 5 },
        { type: "objective", text: "厨房の暖簾を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "noren", label: "厨房の暖簾を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "noren" }, volume: 0.6 },
        { type: "subtitle", text: "暖簾の向こうで、包丁の音。リズムが、あなたの心拍と、同じ。", duration: 5 },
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
        { type: "subtitle", text: "ぶろろろ。駐車場の大型トラックの、アイドリングが、増えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dn-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カウンターの端、作業着の人影。食べ終えた丼を、延々と、見つめている。丼は、空。湯気だけ、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dn-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dn-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dn-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暖簾の向こうから、人影が、のそり。ふっくらした白い手が、あなたの肩に。「おまちどおさま」。丼の中は、顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dn-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dn-hito2", visible: false },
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
        { type: "lights", group: "dn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "食堂の自動ドアが、閉まる。駐車場のトラックが、すべて、入口を、ふさぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dn-hito2", visible: true },
        { type: "move", target: "dn-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dn-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dn-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dn-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ドライブインの深夜食堂",
          text: "「ごちそうさま」\n翌朝、ドライブインのレジに、あなたの名前の、伝票。品目は、「定食　一人前」。値段の欄は、空白だった。",
        },
      ],
    })),
  ],
};
