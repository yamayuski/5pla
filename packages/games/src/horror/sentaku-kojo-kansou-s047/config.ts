import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「大型洗濯場の乾燥室」の演出データ。
 * interact 連鎖、zone 発火、人影 sentaku-hito / sentaku-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentaku-kojo-kansou-s047",
  title: "大型洗濯場の乾燥室",
  intro: [
    "夜の洗濯工場。",
    "乾燥機の回転音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の洗濯工場。リネンを、畳む。", duration: 5 },
        { type: "objective", text: "乾燥機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kansouki", label: "乾燥機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kansouki" }, volume: 0.6 },
        { type: "subtitle", text: "まだ温かい白衣のポケットから、名札。「患者番号」と、知らない名前。", duration: 5 },
        { type: "objective", text: "シーツの山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sheets", label: "シーツの山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sheets" }, volume: 0.6 },
        { type: "subtitle", text: "シーツの山の下で、何かが、小さく、動く。めくると、湿った、跡だけ。", duration: 5 },
        { type: "objective", text: "名札箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nafuda", label: "名札箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nafuda" }, volume: 0.6 },
        { type: "subtitle", text: "名札箱の中の札が、すべて、同じ名前。全部、あなたの名前。", duration: 5 },
        { type: "objective", text: "洗濯槽を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sentaku", label: "洗濯槽を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sentaku" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯槽の水面に、ゆっくり、浮いてくる、白い、布。人の形の、膨らみ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "乾燥機の中で、ごとん、ごとん、と、重い音。洗濯物では、ない重さ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sentaku-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "乾燥機の列の間、白衣の人影。濡れた髪から、水が、ぽたぽた、落ちている。足元に、水溜まり。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sentaku-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sentaku-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sentaku-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全部の乾燥機が、一斉に、回り出す。扉の窓に、全部、同じ顔。人影が、目の前に、ずぶ濡れで、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sentaku-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sentaku-hito2", visible: false },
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
        { type: "lights", group: "sl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "工場の防火扉が、降りる。乾燥機が、すべて、扉を、内側から、叩き始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sentaku-hito2", visible: true },
        { type: "move", target: "sentaku-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sentaku-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sentaku-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sentaku-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "大型洗濯場の乾燥室",
          text: "「あたたまった、よ」\n翌朝、乾燥機の中から、あなたの作業着が、ほかほかの状態で、きれいに畳まれて、出てきた。中身は、なかった。",
        },
      ],
    })),
  ],
};
