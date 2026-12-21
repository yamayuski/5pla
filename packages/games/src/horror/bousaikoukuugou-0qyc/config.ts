import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防空壕の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 hinansha / hinansha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bousaikoukuugou-0qyc",
  title: "防空壕の点呼",
  intro: [
    "閉場後の防空壕。",
    "遠くで、土の落ちる音。",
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
        { type: "subtitle", text: "閉場後の防空壕。坑道を、奥まで、点検する。", duration: 5 },
        { type: "objective", text: "木のベンチを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bench5", label: "木のベンチを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bench5" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチに、人数分の、座った跡。座面が、まだ、あたたかい。", duration: 5 },
        { type: "objective", text: "貼り紙を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "harigami", label: "貼り紙を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "harigami" }, volume: 0.6 },
        { type: "subtitle", text: "貼り紙の避難心得。「点呼に答えぬ者は、置いて行く」。", duration: 5 },
        { type: "objective", text: "水樽を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tarui", label: "水樽を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tarui" }, volume: 0.6 },
        { type: "subtitle", text: "水樽の中に、水面が、揺れる。波紋は、誰かの、震える手の形。", duration: 5 },
        { type: "objective", text: "救急箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kyukyu", label: "救急箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyukyu" }, volume: 0.6 },
        { type: "subtitle", text: "救急箱に、血の滲んだ、古い包帯。包帯が、ひとりでに、解けていく。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、サイレンの音が、一瞬だけ、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hinansha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "壕の奥に、もんぺ姿の人影。膝を抱えて座り、顔を伏せたまま、小さく、数を数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hinansha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hinansha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hinansha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "警報のサイレンが鳴り響く。壕の全ての影が、一斉に立ち上がり、出口へ、殺到する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hinansha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hinansha2", visible: false },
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
        { type: "lights", group: "bk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "坑道の天井から、土が、ぱらぱらと、落ちる。出口側の灯りが、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hinansha2", visible: true },
        { type: "move", target: "hinansha2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hinansha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防空壕の点呼",
          text: "「全員、そろったな」\n翌朝、壕の点呼板に、あなたの名前が、墨で、書き加えられていた。",
        },
      ],
    })),
  ],
};
