import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ボウリング場の十本目」の演出データ。
 * interact 連鎖、zone 発火、人影 bw-hito / bw-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bowling-pin-ichibon-d6s-lyg6",
  title: "ボウリング場の十本目",
  intro: [
    "閉店後のボウリング場。",
    "ピンの、遠い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "閉店後のボウリング場。最後の一投。", duration: 5 },
        { type: "objective", text: "ボール返却を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "henkyaku", label: "ボール返却を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "ボールの指穴から、冷たい息。穴の奥に、小さな、目が、ひとつ。", duration: 5 },
        { type: "objective", text: "ピンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "pin", label: "ピンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pin" }, volume: 0.6 },
        { type: "subtitle", text: "奥のピン。数えると、十一本。次の投球で、十二本。", duration: 5 },
        { type: "objective", text: "スコアモニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "score", label: "スコアモニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "score" }, volume: 0.6 },
        { type: "subtitle", text: "スコアモニター。あなたの名前。得点の欄に、「０」が、ずらり。すべて、ガーター。", duration: 5 },
        { type: "objective", text: "靴棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kutsu", label: "靴棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kutsu" }, volume: 0.6 },
        { type: "subtitle", text: "靴棚の貸出靴。ひとつだけ、あなたのサイズ。中が、湿っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ゴロゴロ。ボールが、返却口から、ひとりでに、あなたの足もとへ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bw-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "レーンの先、ピンの列に混じって、白い人影が一本、立っている。倒れるたび、また、立ち上がる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bw-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bw-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bw-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ガーターの溝から、人影が、ずるずる、這い上がる。球のような頭が、ごろごろと、こちらへ、転がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bw-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bw-hito2", visible: false },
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
        { type: "lights", group: "bw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "レーンの奥の幕が降り、出口のシャッターも、降りる。ボールが、全部、あなたの方へ、転がり出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bw-hito2", visible: true },
        { type: "move", target: "bw-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bw-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bw-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bw-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ボウリング場の十本目",
          text: "「ストライク」\n翌朝、レーンの奥のピンは、十一本。立っているのは、人の形の、白い、何か。倒れた十本の足もとに、あなたの靴が、揃えてあった。",
        },
      ],
    })),
  ],
};
