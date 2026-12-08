import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ピッキング」の演出データ。
 * 倉庫灯 group wh、リフトの警告灯 group beacon、棚番号の看板 s1〜s6（interact）、リスト list、人影 packer / packer2。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "butsuryu-h2ga",
  title: "ピッキング",
  intro: [
    "物流倉庫の夜勤。今夜は、あなたひとり。",
    "ピッキングリストの棚を、順に回って荷物を集める。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.01 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "物流倉庫の夜勤。ピッキングリストの棚を、順に回る。", duration: 5 },
        { type: "objective", text: "リストの棚を順に確認する" },
      ],
    },
    {
      id: "list",
      when: { type: "look", target: "list", maxAngleDeg: 35, maxDistance: 5 },
      actions: [
        { type: "subtitle", text: "A-01、B-07、A-12、B-04、A-09。……六つ目の欄は、空白。", duration: 5 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "s1", label: "棚を確認する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "A-01。荷物、確認。重さが、リストと合わない。", duration: 5 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "s2", label: "棚を確認する", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "B-07。荷物の宛名が、全部、あなたの住所。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "packer-on",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "packer", visible: true },
        { type: "subtitle", text: "棚の陰に、作業員が立っている。シフト表に、他の人は、いない。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "packer-gone",
      when: { type: "lookAway", target: "packer", minAngleDeg: 65 },
      requires: ["packer-on"],
      actions: [
        { type: "visible", target: "packer", visible: false },
        { type: "lights", group: "beacon", on: true },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "フォークリフトの警告灯が、回り出した。……リフトは、昨日から、故障のはず。", duration: 5 },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "s3", label: "棚を確認する", maxDistance: 3 },
      requires: ["p2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "subtitle", text: "A-12。荷物の中から、小さな、叩く音。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "p4",
      when: { type: "interact", target: "s4", label: "棚を確認する", maxDistance: 3 },
      requires: ["p3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.4 },
        { type: "lights", group: "wh", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "B-04。照明が、半分、落ちた。リストの最後の欄に、文字が、浮かんでいる。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "drone", level: 0.25 },
        { type: "flashlight", state: "on" },
      ],
    },
    {
      id: "p5",
      when: { type: "interact", target: "s5", label: "棚を確認する", maxDistance: 3 },
      requires: ["p4"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "subtitle", text: "A-09。最後の欄に、書かれていた。「あなた」", duration: 5 },
        { type: "heartbeat", bpm: 120 },
        { type: "objective", text: "六つ目の棚を、確認する" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 150 },
      unless: ["p4"],
      actions: [
        { type: "lights", group: "wh", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "倉庫の照明が、一斉に落ちた。", duration: 5 },
        { type: "drone", level: 0.25 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "last",
      when: { type: "interact", target: "s6", label: "六つ目の棚を確認する", maxDistance: 3 },
      requiresAny: ["p5", "auto-dark"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "packer2", visible: true },
        { type: "face", target: "packer2" },
        { type: "sound", sound: "thud", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "棚の荷物の前に、作業員が、立っている。荷物の宛名は、あなた。", duration: 5 },
      ],
    },
    {
      id: "last-auto",
      when: { type: "time", at: 210 },
      unless: ["last", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "packer2", visible: true },
        { type: "face", target: "packer2" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "最後の棚の前に、人影が、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "packer2", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["last", "last-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "packer2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "packer2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ピッキング",
          text: "翌朝の棚卸しで、棚番号の最後の欄だけが、空棚として、記録されていた。\n荷物の重さは、六十二キロ。送り状には、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
