import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「道の駅のトイレ」の演出データ。
 * 個室 kosshitsu → senmen → dryer → locker2 の interact 連鎖、zone 発火の消灯、人影 untenshu2 / kosshitsu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hitchhike-michinoeki-xl5g",
  title: "道の駅のトイレ",
  intro: [
    "深夜の道の駅。",
    "遠くを走る、トラックの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.055, 0.05], density: 0.015 },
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
        { type: "subtitle", text: "深夜の長距離ドライブ。道の駅のトイレに、立ち寄る。", duration: 5 },
        { type: "objective", text: "個室を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kosshitsu", label: "個室を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kosshitsu" }, volume: 0.6 },
        { type: "subtitle", text: "個室の扉が、全て、閉まっている。足は、一つも、見えない。扉の下から、水が、流れ出る。", duration: 5 },
        { type: "objective", text: "洗面台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "senmen", label: "洗面台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "senmen" }, volume: 0.6 },
        { type: "subtitle", text: "洗面台の鏡に、あなたの後ろの個室から、扉を、叩く、人影。", duration: 5 },
        { type: "objective", text: "ドライヤーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "dryer", label: "ドライヤーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "dryer" }, volume: 0.6 },
        { type: "subtitle", text: "ハンドドライヤーが、勝手に、動く。温風に、混じる、息のにおい。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "locker2", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "locker2" }, volume: 0.6 },
        { type: "subtitle", text: "清掃ロッカーの中。モップが、人の形に、立っている。濡れた足跡が、中へ、続く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トイレの蛍光灯が、端から、順に、消える。水が、全ての蛇口から、流れ出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshu2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洗面台の鏡の前に、運転手風の影。蛇口を、出しっぱなしにしたまま、顔を、洗い続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshu2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshu2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kosshitsu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の個室の扉が開き、ずぶ濡れの人影が、這い出す。便器の水を、床に引きずりながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kosshitsu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kosshitsu2", visible: false },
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
        { type: "lights", group: "mh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "個室の扉が、順番に、叩かれ、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kosshitsu2", visible: true },
        { type: "move", target: "kosshitsu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kosshitsu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kosshitsu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kosshitsu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "道の駅のトイレ",
          text: "「ご利用ありがとうございました」\n翌朝、道の駅の個室の一つに、「故障中」の貼り紙があった。中には、あなたの車の鍵と、濡れた足跡だけが、残っていた。",
        },
      ],
    })),
  ],
};
