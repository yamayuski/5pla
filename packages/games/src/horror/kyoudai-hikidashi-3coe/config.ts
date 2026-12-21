import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鉄道博物館の運転シミュレータ」の演出データ。
 * interact 連鎖、zone 発火、人影 shasho / shasho2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoudai-hikidashi-3coe",
  title: "鉄道博物館の運転シミュレータ",
  intro: [
    "夜の博物館。",
    "展示の車両が、軋む。",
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
        { type: "subtitle", text: "閉館後の鉄道博物館。シミュレータの電源を、落とす。", duration: 5 },
        { type: "objective", text: "運転シミュレータを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "simu", label: "運転シミュレータを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "simu" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの路線図。終点は、「あなたの家の最寄り駅」。その先に、線が、延びている。", duration: 5 },
        { type: "objective", text: "駅名標を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ekimei", label: "駅名標を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ekimei" }, volume: 0.6 },
        { type: "subtitle", text: "駅名標の駅名が、書き換わる。「次は　きさらぎ」。", duration: 5 },
        { type: "objective", text: "切符の展示を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kippu3", label: "切符の展示を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kippu3" }, volume: 0.6 },
        { type: "subtitle", text: "展示の切符が、全て、行き先「あなた」。発行日は、今夜。", duration: 5 },
        { type: "objective", text: "信号機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shingo", label: "信号機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "shingo" }, volume: 0.6 },
        { type: "subtitle", text: "信号機が、赤から、青へ。展示のはずが、足元の線路が、わずかに、鳴る。", duration: 5 },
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
        { type: "subtitle", text: "シミュレータの警笛が、一度、短く、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shasho", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示車両の陰に、車掌の制服。白い手袋で、懐中時計を持ち、あなたの発車時刻を、確認している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shasho", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shasho", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shasho2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "警笛が、館内に鳴り響く。車掌の影が、笛を吹きながら、閃光とともに、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shasho2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shasho2", visible: false },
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
        { type: "subtitle", text: "警笛と共に、館内の照明が落ちる。出口が、ホームの、行き止まりに、変わる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shasho2", visible: true },
        { type: "move", target: "shasho2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shasho2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shasho2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shasho2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鉄道博物館の運転シミュレータ",
          text: "「次は、終点です」\n翌朝、シミュレータの運転席に、あなたの定期券が、置かれていた。降車駅は、空白だった。",
        },
      ],
    })),
  ],
};
