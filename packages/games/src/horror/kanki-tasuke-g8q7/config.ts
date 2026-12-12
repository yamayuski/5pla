import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「換気塔の点検口」の演出データ。
 * interact 連鎖、zone 発火、人影 tonneru-kage / tonneru-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kanki-tasuke-g8q7",
  title: "換気塔の点検口",
  intro: [
    "夜のトンネル換気所。",
    "風の唸りが、声に、聞こえる。",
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
        { type: "subtitle", text: "夜のトンネル換気所。点検を、始める。", duration: 5 },
        { type: "objective", text: "送風機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "soufuuki", label: "送風機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "soufuuki" }, volume: 0.6 },
        { type: "subtitle", text: "監視盤のトンネル内カメラ。誰もいない道路に、テールランプの赤い尾が、流れる。", duration: 5 },
        { type: "objective", text: "監視盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kanshi", label: "監視盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanshi" }, volume: 0.6 },
        { type: "subtitle", text: "点検簿に、「十年前の事故　車両　十二台」の書き込み。インクが、新しい。", duration: 5 },
        { type: "objective", text: "点検簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenken3", label: "点検簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tenken3" }, volume: 0.6 },
        { type: "subtitle", text: "非常電話の受話器が、外れている。中から、息づかいと、子供の声。", duration: 5 },
        { type: "objective", text: "非常電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denwa5", label: "非常電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "denwa5" }, volume: 0.6 },
        { type: "subtitle", text: "送風機の羽根の隙間に、白い、布切れ。引っかかって、ひらひら、揺れている。", duration: 5 },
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
        { type: "subtitle", text: "送風機の唸りに混じって、遠くから、クラクションが、一度だけ、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tonneru-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "送風機の格子の向こう、排気ダクトの中から、人影が、こちらを、覗いている。風が、顔の形に、なびいている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tonneru-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tonneru-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tonneru-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "送風機が、逆回転する。ダクトから、無数の黒い手が、風と一緒に、吹き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tonneru-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tonneru-kage2", visible: false },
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
        { type: "lights", group: "kt2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "換気所の扉が、風圧で、閉じる。送風機が、止まる。静寂の中、足音が、ダクトを、這ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tonneru-kage2", visible: true },
        { type: "move", target: "tonneru-kage2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tonneru-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonneru-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonneru-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "換気塔の点検口",
          text: "「のせてって」\n翌朝、トンネル内の監視映像に、誰もいない道路を歩く、あなたの背中が、映っていた。",
        },
      ],
    })),
  ],
};
