import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「縁日の帰り道の提灯」の演出データ。
 * interact 連鎖、zone 発火、人影 en-hito / en-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "enichi-kaerimichi-x4-9t3d",
  title: "縁日の帰り道の提灯",
  intro: [
    "夏祭りの夜。",
    "遠い太鼓、下駄の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜祭りの帰り道、参道を石段へ向かって歩く。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chouchin", label: "提灯を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chouchin" }, volume: 0.6 },
        { type: "subtitle", text: "屋台の跡に、お面が一つ。買った覚えのない、狐の面。", duration: 5 },
        { type: "objective", text: "屋台の跡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yatai", label: "屋台の跡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "yatai" }, volume: 0.6 },
        { type: "subtitle", text: "狛犬の顔が、さっきと逆を向いている。", duration: 5 },
        { type: "objective", text: "狛犬を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "komainu", label: "狛犬を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "komainu" }, volume: 0.6 },
        { type: "subtitle", text: "遠くの太鼓が、あなたの歩調に、合わせて、鳴る。", duration: 5 },
        { type: "objective", text: "鳥居を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "torii", label: "鳥居を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "torii" }, volume: 0.6 },
        { type: "subtitle", text: "鳥居の下に、小さな、お面の子どもたち。数が、増える。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "提灯が、あなたの後ろから、順番に、消えている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "en-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "石段の手前、お面の人影が、一列に、並んでいる。全員、狐の面。同じ背丈。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "en-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "en-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "en-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "狐の面が、一斉に外れ、中は、全員、同じ、あなたの顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "en-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "en-hito2", visible: false },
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
        { type: "lights", group: "en", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "参道の提灯が全て消え、後ろから、下駄の足音が、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "en", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "en-hito2", visible: true },
        { type: "move", target: "en-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "en-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "en-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "en-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "縁日の帰り道の提灯",
          text: "「また、来年」\n翌朝、神主が、参道の石段の下に、あなたの財布と、一つ増えた狐の面を、拾う。面の裏に、あなたの名前。",
        },
      ],
    })),
  ],
};
