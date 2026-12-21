import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「街道の道祖神」の演出データ。
 * interact 連鎖、zone 発火、人影 tabibito / tabibito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hokora-kaido-kitsune-avz7",
  title: "街道の道祖神",
  intro: [
    "夜の旧街道。",
    "遠くで、鈴が、鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の旧街道。道祖神を、数えながら、通り抜ける。", duration: 5 },
        { type: "objective", text: "道祖神を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dosojin", label: "道祖神を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dosojin" }, volume: 0.6 },
        { type: "subtitle", text: "道祖神の数が、一体、増えている。増えた一体は、まだ、湿っている。", duration: 5 },
        { type: "objective", text: "石碑を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sekihi", label: "石碑を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sekihi" }, volume: 0.6 },
        { type: "subtitle", text: "石碑に、新しい文字。「ここより先、人の道に非ず」。彫り跡が、まだ、白い。", duration: 5 },
        { type: "objective", text: "古い提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chouchin", label: "古い提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chouchin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯が、ひとりでに、灯る。灯りの中に、並んで歩く、影が、見える。", duration: 5 },
        { type: "objective", text: "地蔵を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jizo2", label: "地蔵を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jizo2" }, volume: 0.6 },
        { type: "subtitle", text: "地蔵の首が、こちらを向いている。さっきは、背を向けていた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くで、鈴の音。一歩ごとに、合わせて、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tabibito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "道の先の闇に、笠をかぶった旅人。ずっと、同じ距離を、保って、先を、歩いている。振り向く気配が、ある。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tabibito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tabibito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tabibito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "笠が、ゆっくり、上がる。顔の位置に、道祖神と、同じ、のっぺりした石。その口が、大きく、裂けた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tabibito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tabibito2", visible: false },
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
        { type: "lights", group: "kd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "街道の先の関所門が、閉まる。来た道には、道祖神が、並んで、塞いでいる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tabibito2", visible: true },
        { type: "move", target: "tabibito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tabibito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tabibito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "街道の道祖神",
          text: "「通すわけには、いかん」\n翌朝、街道の道祖神は、一体、増えていた。新しい一体は、あなたの服を、着ていた。",
        },
      ],
    })),
  ],
};
