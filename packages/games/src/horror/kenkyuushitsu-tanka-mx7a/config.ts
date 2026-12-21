import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「大学の古い共同研究室」の演出データ。
 * interact 連鎖、zone 発火、人影 kenkyuusha / kenkyuusha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenkyuushitsu-tanka-mx7a",
  title: "大学の古い共同研究室",
  intro: [
    "夜の大学の研究室。",
    "遠くで、装置の駆動音。",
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
        { type: "subtitle", text: "夜の大学の研究室。データを、整理する。", duration: 5 },
        { type: "objective", text: "測定装置を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sokutei", label: "測定装置を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sokutei" }, volume: 0.6 },
        { type: "subtitle", text: "測定装置のログ。「被験者　あなた。体温　上昇中。心拍　上昇中」。測定開始は、一時間前。", duration: 5 },
        { type: "objective", text: "実験ノートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "notebook", label: "実験ノートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "notebook" }, volume: 0.6 },
        { type: "subtitle", text: "実験ノートの筆跡が、あなたと同じ。ページの最後。「本日の被験者は、全員、帰らなかった」。", duration: 5 },
        { type: "objective", text: "ホワイトボードを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "board2", label: "ホワイトボードを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "board2" }, volume: 0.6 },
        { type: "subtitle", text: "ボードの数式の答えが、全て、あなたの寿命の、日数。残りは、わずか。", duration: 5 },
        { type: "objective", text: "薬品棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yakuhin", label: "薬品棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yakuhin" }, volume: 0.6 },
        { type: "subtitle", text: "薬品棚の一つのラベル。「被験者の標本　あなた」。瓶の中に、何かが、浮かぶ。", duration: 5 },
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
        { type: "subtitle", text: "測定装置が、一斉に、起動する。ログに、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kenkyuusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "研究室の奥に、白衣の人。顕微鏡を、覗いたまま、ずっと、手元に、あなたのノートを、書き写している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kenkyuusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kenkyuusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kenkyuusha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "測定装置のモニターに、巨大な、あなたの顔。研究者が、白衣のまま、振り向き、全員、あなたの顔で、笑った。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kenkyuusha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kenkyuusha2", visible: false },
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
        { type: "lights", group: "kt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "装置の電子音が、早くなる。あなたの、心拍と、同期して。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kenkyuusha2", visible: true },
        { type: "move", target: "kenkyuusha2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kenkyuusha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuusha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuusha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "大学の古い共同研究室",
          text: "「測定、完了です」\n翌朝、研究室のデータに、新しい論文。被験者の氏名は、あなた。結果の欄には、「経過観察、終了」とあった。",
        },
      ],
    })),
  ],
};
