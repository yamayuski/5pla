import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「登山届の最終ページ」の演出データ。
 * ノート note-1〜3 の interact 連鎖、黒板 count の差し替え、入口 exit-door、山側の人影 hiker。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "toujo-todoke-v299",
  title: "登山届の最終ページ",
  intro: [
    "登山口の無人小屋。最終バスは行ってしまった。",
    "机の上に、登山届のノートが三冊。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.04, 0.05, 0.04], density: 0.015 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終バスを降りた登山口。無人の小屋には、登山届のノートだけが置かれている。", duration: 5 },
        { type: "objective", text: "登山届に目を通す" },
      ],
    },
    {
      id: "n1",
      when: { type: "interact", target: "note-1", label: "1冊目を開く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "note-1" }, volume: 0.4 },
        { type: "subtitle", text: "今日の日付の欄。名前は――自分の字だ。まだ何も書いていないのに。", duration: 5 },
        { type: "objective", text: "2冊目を開く" },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "n2",
      when: { type: "interact", target: "note-2", label: "2冊目を開く", maxDistance: 3 },
      requires: ["n1"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "同じ名前が、昨日にも、一昨年にも。下山時刻の欄だけが、すべて空白。", duration: 5 },
        { type: "objective", text: "3冊目を開く" },
        { type: "visible", target: "count", visible: false },
        { type: "visible", target: "count2", visible: true },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "n3",
      when: { type: "interact", target: "note-3", label: "3冊目を開く", maxDistance: 3 },
      requires: ["n2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "door", door: "exit-door", state: "lock" },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "hut", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "最後のページ。『下山予定：なし』の隣に、いま書き足されたばかりの インクが 光っている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "clock",
      when: { type: "after", trigger: "n3", delay: 6 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "山側の戸が、内側から叩かれている。", duration: 5 },
      ],
    },
    {
      id: "appear",
      when: { type: "after", trigger: "n3", delay: 16 },
      actions: [
        { type: "visible", target: "hiker", visible: true },
        { type: "sound", sound: "creak", at: { node: "trail-gate" }, volume: 0.7 },
        { type: "move", target: "hiker", to: [0, 0, 5.6], duration: 3 },
        { type: "heartbeat", bpm: 125 },
        { type: "subtitle", text: "登山靴の足音。泥だらけの人影が、こちらへ歩いてくる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hiker", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["n3"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hiker" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hiker" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "登山届の最終ページ",
          text: "「届け出ありがとうございます」\n翌朝、小屋の登山届の今日の欄に、新しい名前が追加されていた。\n下山の欄は、また空白のままだった。",
        },
      ],
    })),
  ],
};
