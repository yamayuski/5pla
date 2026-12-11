import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「陶芸教室の窯出し」の演出データ。
 * ろくろ rokuro → tana9 → nendo → kama9 の interact 連鎖、zone 発火の割れる音、人影 seito11 / seito12、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dento-kougei-kama-4dk4",
  title: "陶芸教室の窯出し",
  intro: [
    "閉校後の陶芸教室。",
    "窯の熱で、壁が、かすかに、温かい。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.1, 0.06, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "閉校後の陶芸教室。窯出しの準備。", duration: 5 },
        { type: "objective", text: "ろくろを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rokuro", label: "ろくろを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "rokuro" }, volume: 0.6 },
        { type: "subtitle", text: "ろくろが、ひとりで回る。粘土は、さっきまで、器。今は、人の顔の形。", duration: 5 },
        { type: "objective", text: "乾燥棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tana9", label: "乾燥棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana9" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥棚の湯呑みの底に、全て、指紋。小さな、子どもの、指。", duration: 5 },
        { type: "objective", text: "粘土の袋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nendo", label: "粘土の袋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nendo" }, volume: 0.6 },
        { type: "subtitle", text: "粘土の袋の中は、湿っている。人の髪が、粘土に、練り込まれている。", duration: 5 },
        { type: "objective", text: "窯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kama9", label: "窯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kama9" }, volume: 0.6 },
        { type: "subtitle", text: "窯の覗き窓に、炎ではなく、目。焼きあがる前の、器の中から、こちらを見ている。", duration: 5 },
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
        { type: "subtitle", text: "窯の中から、器の割れる音が、連続する。ひびの入る音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito11", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ろくろの前に、泥だらけの生徒の背。回転が、止まらないまま、手だけが、粘土を、人の形に、整えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito11", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito11", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito12", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窯の扉が内側から開き、赤く焼けた、器の形の何かが、ひび割れながら、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito12", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito12", visible: false },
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
        { type: "lights", group: "dk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窯の扉の隙間から、熱気と、焦げた匂いが、押し寄せる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito12", visible: true },
        { type: "move", target: "seito12", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito12", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito12" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito12" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "陶芸教室の窯出し",
          text: "「扉に触れないこと」\n翌朝の窯出しで、焼きあがった大きな器の中に、あなたの眼鏡が、釉薬で、固められていた。",
        },
      ],
    })),
  ],
};
