import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「大掃除の押入れ」の演出データ。
 * interact 連鎖、zone 発火、人影 os-hito / os-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "osouji-oshiire-j3-yc7y",
  title: "大掃除の押入れ",
  intro: [
    "夜の和室。",
    "遠くで、除夜の、準備の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "年末の大掃除。和室の押入れを、片づける。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "扉の向こうに、また押入れ。中の箱に、あなたの、子どもの頃の名前。", duration: 5 },
        { type: "objective", text: "雑巾バケツを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bakets", label: "雑巾バケツを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bakets" }, volume: 0.6 },
        { type: "subtitle", text: "バケツの水が、真っ黒。雑巾を絞ると、髪の毛が、ずるり。", duration: 5 },
        { type: "objective", text: "古い箪笥を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tansu", label: "古い箪笥を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tansu" }, volume: 0.6 },
        { type: "subtitle", text: "箪笥の引き出しが、順に、ひとりでに開く。中は、全部、空っぽ。", duration: 5 },
        { type: "objective", text: "障子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shouji", label: "障子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shouji" }, volume: 0.6 },
        { type: "subtitle", text: "障子の向こう、すすり泣き。影が、座って、膝を抱えている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の壁に、小さな扉。取っ手は、子どもの高さ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "os-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "押入れの前、正座した人影。襖の隙間から、中を、のぞいて、小声で、数を数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "os-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "os-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "os-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れの奥から、無数の腕が伸び、あなたを引きずり込む。襖の内側には、無数の、爪のあと。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "os-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "os-hito2", visible: false },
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
        { type: "lights", group: "os", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の襖が、閉まる。押入れの扉が、全部、同時に、開く。奥の闇が、広がってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "os", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "os-hito2", visible: true },
        { type: "move", target: "os-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "os-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "os-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "os-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "大掃除の押入れ",
          text: "「かくれんぼ、まだ、終わってないよ」\n翌朝、大掃除は、きれいに終わっていた。押入れの一番奥に、あなたの靴が、揃えて置かれていた。",
        },
      ],
    })),
  ],
};
