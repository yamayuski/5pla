import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「休日診療所の待合番号」の演出データ。
 * interact 連鎖、zone 発火、人影 kanjaK / kanjaK2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuujitsu-clinic-matsu-x6oh",
  title: "休日診療所の待合番号",
  intro: [
    "休日夜間診療所。",
    "遠くで、救急車の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "休日の夜間診療所。待合の番号を、案内する。", duration: 5 },
        { type: "objective", text: "電光掲示板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "keijiban", label: "電光掲示板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "keijiban" }, volume: 0.6 },
        { type: "subtitle", text: "電光掲示板に、「十三番」。受付の番号札は、十二番まで。", duration: 5 },
        { type: "objective", text: "受付を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uketsuke", label: "受付を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "長椅子の患者が、一人、立ち上がる。診察室へ、入っていく。扉は、開かない。", duration: 5 },
        { type: "objective", text: "長椅子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "benchK", label: "長椅子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "benchK" }, volume: 0.6 },
        { type: "subtitle", text: "受付の問診票。「症状」の欄に、全員、「見られている」。", duration: 5 },
        { type: "objective", text: "診察室の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shinsatsuD", label: "診察室の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shinsatsuD" }, volume: 0.6 },
        { type: "subtitle", text: "診察室の中から、「次の方」と、あなたの声。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "呼び出しのチャイムが、鳴る。番号は、「十三」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanjaK", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "長椅子の列に、マスクの患者の人影。順番を、待つように、うつむいている。咳が、一度も、聞こえない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanjaK", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanjaK", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanjaK2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "診察室の扉が、勢いよく開く。待合の全員が、立ち上がり、一斉に、あなたの名前を、呼ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanjaK2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanjaK2", visible: false },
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
        { type: "lights", group: "kc2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "待合の全員が、一斉に、立ち上がる。出口の前に、人の壁が、できる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kc2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanjaK2", visible: true },
        { type: "move", target: "kanjaK2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanjaK2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanjaK2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanjaK2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "休日診療所の待合番号",
          text: "「十三番の方、どうぞ」\n翌朝、診療所のカルテの最後に、あなたの名前が、あった。診断欄には、「処置不要。待機」とだけ、書かれていた。",
        },
      ],
    })),
  ],
};
