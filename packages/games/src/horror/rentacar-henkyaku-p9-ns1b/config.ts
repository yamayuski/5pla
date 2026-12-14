import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「レンタカーの返却」の演出データ。
 * interact 連鎖、zone 発火、人影 rc-hito / rc-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rentacar-henkyaku-p9-ns1b",
  title: "レンタカーの返却",
  intro: [
    "夜の営業所。",
    "アイドリングの、低い音。",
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
        { type: "subtitle", text: "レンタカーを、返却する。車内を、確認する。", duration: 5 },
        { type: "objective", text: "借りた車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "car", label: "借りた車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "car" }, volume: 0.6 },
        { type: "subtitle", text: "カーナビの履歴。目的地が、すべて、同じ山道。最後の履歴は、今日の、日付。", duration: 5 },
        { type: "objective", text: "カーナビを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "navi", label: "カーナビを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "navi" }, volume: 0.6 },
        { type: "subtitle", text: "返却ポストの中から、鍵の束の音。数が、年々、増えている。", duration: 5 },
        { type: "objective", text: "返却ポストを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "post", label: "返却ポストを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "post" }, volume: 0.6 },
        { type: "subtitle", text: "トランクが、軋む。荷物は、積んで、いない。", duration: 5 },
        { type: "objective", text: "事務所を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jimusho", label: "事務所を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "jimusho" }, volume: 0.6 },
        { type: "subtitle", text: "事務所の窓に、貼り紙。「返却されない　お客様　三十七名」", duration: 5 },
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
        { type: "subtitle", text: "後部座席に、他人のスマートフォンと、片方の靴。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rc-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "営業所の影、制服の人影。返却確認の書類を、持っている。顔の位置に、帽子しか、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rc-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rc-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rc-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車のトランクが、跳ね上がり、中から、シートベルトに巻かれた、人影が、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rc-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rc-hito2", visible: false },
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
        { type: "lights", group: "rc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口ゲートが、下りる。車のヘッドライトが、勝手に点灯。ナビが、あなたの現在地を、指す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rc-hito2", visible: true },
        { type: "move", target: "rc-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rc-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rc-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rc-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "レンタカーの返却",
          text: "「ご返却、ありがとうございます。次の、お客様が、お待ちです」\n翌朝、返却車両の車内。ナビの履歴に、新しい行き先が、ひとつ。座席に、あなたの、名札。",
        },
      ],
    })),
  ],
};
