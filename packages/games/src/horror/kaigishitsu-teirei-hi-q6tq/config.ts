import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貸会議室の定例会」の演出データ。
 * interact 連鎖、zone 発火、人影 kaigi-kage / kaigi-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaigishitsu-teirei-hi-q6tq",
  title: "貸会議室の定例会",
  intro: [
    "深夜の貸会議室。",
    "空調の音。",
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
        { type: "subtitle", text: "深夜の貸会議室。議事録を、まとめる。", duration: 5 },
        { type: "objective", text: "議事録を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gijiroku", label: "議事録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "gijiroku" }, volume: 0.6 },
        { type: "subtitle", text: "ホワイトボードの議題が、書き換わっている。最後の項目は、「あなたの処遇」。", duration: 5 },
        { type: "objective", text: "ホワイトボードを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "wb", label: "ホワイトボードを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "wb" }, volume: 0.6 },
        { type: "subtitle", text: "プロジェクターが、勝手に、点灯。投影された席次表に、座席が、一つ、多い。", duration: 5 },
        { type: "objective", text: "プロジェクターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "proj", label: "プロジェクターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "proj" }, volume: 0.6 },
        { type: "subtitle", text: "空席の椅子が、あたたかい。さっきまで、誰かが、座っていた。", duration: 5 },
        { type: "objective", text: "空席の椅子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isu", label: "空席の椅子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isu" }, volume: 0.6 },
        { type: "subtitle", text: "会議室の時計が、全部、同じ時刻。針が、止まっている。", duration: 5 },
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
        { type: "subtitle", text: "出席者は、七名。議事録の署名欄には、八つ。八つ目の筆跡だけ、濡れている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaigi-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "長机の末席に、背広の人影。資料を、読むふりで、こちらを、うかがっている。顔が、資料で、隠れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaigi-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaigi-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaigi-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "プロジェクターが、点く。映ったのは、会議室の天井。天井に、逆さの顔が、貼りついていた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaigi-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaigi-kage2", visible: false },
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
        { type: "lights", group: "kgs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "会議室の扉の鍵が、かちり、と、閉まる。ホワイトボードの文字が、ひとりでに、増えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kgs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaigi-kage2", visible: true },
        { type: "move", target: "kaigi-kage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaigi-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaigi-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaigi-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貸会議室の定例会",
          text: "「議題は、以上です」\n翌朝、貸会議室の予約表に、あなたの名前が、一晩、書かれていた。議事録は、白紙のままだった。",
        },
      ],
    })),
  ],
};
