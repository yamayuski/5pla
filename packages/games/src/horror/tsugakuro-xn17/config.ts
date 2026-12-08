import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防犯ブザーの通学路」の演出データ。
 * 街灯 group lamp、旗 flag-1〜5、ブザー bag、人影 child / stranger。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsugakuro-xn17",
  title: "防犯ブザーの通学路",
  intro: [
    "夜の通学路を、子どもの頃のように歩いてみる。",
    "電柱の黄色い旗を、一本ずつ、数えながら。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 18] },
  fog: { color: [0.03, 0.03, 0.05], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "夜の通学路。電柱の旗の数を、数えながら歩く、あの頃の癖。", duration: 5 },
        { type: "objective", text: "通学路を、学校の方へ歩く" },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "flag-1", label: "旗を数える", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "一本目。黄色い旗が、風もないのに、ゆれている。", duration: 5 },
      ],
    },
    {
      id: "buzz1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "sound", sound: "buzz", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "ピピピピ。背中から、防犯ブザーの音。ランドセルは、背負っていない。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "bag",
      when: { type: "interact", target: "bag", label: "背中を確かめる", maxDistance: 3 },
      requires: ["buzz1"],
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "手を伸ばすと、背中には、小さな、軽いものが、ぶら下がっている。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "f3",
      when: { type: "interact", target: "flag-3", label: "旗を数える", maxDistance: 3 },
      requires: ["f1"],
      actions: [
        { type: "subtitle", text: "三本目。……旗が、足りない。さっき、二本目の次に、もう一本あったはず。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "child",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "child", visible: true },
        { type: "subtitle", text: "道の先に、黄色い帽子の子どもが、背を向けて立っている。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "child-move",
      when: { type: "lookAway", target: "child", minAngleDeg: 65 },
      requires: ["child"],
      actions: [
        { type: "move", target: "child", to: [0, 0, 20], duration: 5 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "h110",
      when: { type: "interact", target: "house-110", label: "こども110番を見る", maxDistance: 3 },
      requires: ["f3"],
      actions: [
        { type: "subtitle", text: "『夜間　不在』。……窓の中の灯りが、一つ、つく。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "lamp", on: false },
        { type: "sound", sound: "buzz", at: "behind", volume: 1.0 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "街灯が、すべて消えた。防犯ブザーが、もっと、大きく、鳴りだした。", duration: 5 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "lamp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "stranger", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "背後に、大人の影。歩幅が、あなたと、揃っている。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "学校へ走る" },
      ],
    },
    {
      id: "buzzer",
      when: { type: "interact", target: "bag", label: "防犯ブザーを引く", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 1.0 },
        { type: "move", target: "stranger", to: [0, 0, 2.4], duration: 0.6 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ピンを引いた瞬間、ブザーが止まった。……背後で、同じ音が、近づく。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["buzzer", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "stranger", to: [0, 0, 2.4], duration: 1.5 },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "stranger", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["buzzer", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stranger" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stranger" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防犯ブザーの通学路",
          text: "翌朝、通学路の電柱に、黄色い旗が一本、増えていた。\n見守り隊の人は、「もともと六本です」と、答えた。",
        },
      ],
    })),
  ],
};
