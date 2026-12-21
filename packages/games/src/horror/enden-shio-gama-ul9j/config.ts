import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「塩田の釜屋」の演出データ。
 * interact 連鎖、zone 発火、人影 shiohito / shiohito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "enden-shio-gama-ul9j",
  title: "塩田の釜屋",
  intro: [
    "夜の塩田。",
    "釜の湯の、煮える音。",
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
        { type: "subtitle", text: "夜の塩田。釜の火を、見守る。", duration: 5 },
        { type: "objective", text: "釜を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kama2", label: "釜を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kama2" }, volume: 0.6 },
        { type: "subtitle", text: "釜の底に、白い粉。塩ではない。つまむと、指の骨のような、細かい、破片。", duration: 5 },
        { type: "objective", text: "塩俵を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shiotawara", label: "塩俵を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shiotawara" }, volume: 0.6 },
        { type: "subtitle", text: "塩俵の山の形が、人の姿に、見えてくる。数えるたび、一つ、近づく。", duration: 5 },
        { type: "objective", text: "薪を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "maki3", label: "薪を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "maki3" }, volume: 0.6 },
        { type: "subtitle", text: "薪が、ひとりでに、釜の下へ、くべられる。燃える薪が、人の腕の形。", duration: 5 },
        { type: "objective", text: "海水樽を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "taru", label: "海水樽を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "taru" }, volume: 0.6 },
        { type: "subtitle", text: "海水樽の水面に、顔が、映る。自分の顔が、白く固まっていく。", duration: 5 },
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
        { type: "subtitle", text: "釜の湯が、ぐつ、と、煮える。海水の匂いに、混じる、焦げた匂い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shiohito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "釜の湯気の向こうに、全身が、塩で白く固まった人影。歩くたび、塩が、ぱらぱらと、床に、こぼれる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shiohito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shiohito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shiohito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "塩の人影が、粉々に、砕ける。砕けた白い粉が、嵐のように、あなたの顔を、覆い、目と口を、塞ぐ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shiohito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shiohito2", visible: false },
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
        { type: "lights", group: "ed", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "釜屋の戸が、潮風で、閉まる。足元に、塩が、積もり、出口に、白い山が、できる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ed", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shiohito2", visible: true },
        { type: "move", target: "shiohito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shiohito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiohito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shiohito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "塩田の釜屋",
          text: "「しょっぱいね」\n翌朝、釜屋の塩の山に、人の形の窪みが、できていた。あなたの背丈の、窪みだった。",
        },
      ],
    })),
  ],
};
