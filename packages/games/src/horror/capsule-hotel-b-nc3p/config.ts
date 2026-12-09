import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カプセルの廊下」の演出データ。
 * カプセル capsule → locker → vending → guide の interact 連鎖、zone 発火のカーテン音、人影 guest / curtain、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "capsule-hotel-b-nc3p",
  title: "カプセルの廊下",
  intro: [
    "深夜のカプセルホテル。",
    "空調の、低い音。",
  ],
  spawn: { position: [0, 1.6, 0.6], lookAt: [0, 1.3, 7] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.014 },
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
        { type: "subtitle", text: "深夜のカプセルホテル。静かな通路を、トイレへ。", duration: 5 },
        { type: "objective", text: "カプセルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "capsule", label: "カプセルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "capsule" }, volume: 0.6 },
        { type: "subtitle", text: "自分のカプセルに戻る。寝具の上に、もう一人ぶんの、体温の跡。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "locker", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "locker" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの鍵の番号が、全部、同じ。あなたの番号。中から、小さく、ノックされる。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "vending", label: "自販機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "vending" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の「売切」の文字が、全部、「満室」に、変わっている。", duration: 5 },
        { type: "objective", text: "案内を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "guide", label: "案内を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "guide" }, volume: 0.6 },
        { type: "subtitle", text: "館内案内。「ご宿泊は、お一人様、一泊まで」。宿泊記録の列に、あなたの名が、毎日。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "全部のカプセルの、カーテンが、同時に、閉まる音。そして、内側から、爪の音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "guest", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カプセルの縁から、白い足が、一本、垂れている。足首に、宿泊者のタグ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "guest", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "guest", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "curtain", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "一番奥のカーテンが、開く。中から、這い出す、人影。タグには、あなたの番号。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "curtain", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "curtain", visible: false },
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
        { type: "lights", group: "cap", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の灯りが、一つ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cap", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "curtain", visible: true },
        { type: "move", target: "curtain", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "curtain", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "curtain" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 324 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "curtain" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カプセルの廊下",
          text: "「ご利用ありがとうございました」\n翌朝、チェックアウトの記録は、あなたの名前で、三百六十五回分、あった。Ｂ－１３のカーテンの内側には、爪の跡が、びっしり。",
        },
      ],
    })),
  ],
};
