import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「教習所コース」の演出データ。
 * コース灯 group course、赤灯 group end、標識 sign1〜4、教習原簿 card、人影 pedestrian / instructor。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoshujo-9rx7",
  title: "教習所コース",
  intro: [
    "閉鎖された教習所のコース。",
    "車はない。歩いて一周する。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.03, 0.03, 0.05], density: 0.012 },
  ambient: { intensity: 0.14, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉鎖された教習所。教習車の代わりに、コースを歩いて一周する。", duration: 5 },
        { type: "objective", text: "標識を順に確認する" },
      ],
    },
    {
      id: "card",
      when: { type: "look", target: "card", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "本日の指導員：未登録。……助手席に、誰かが乗っている気がする。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "s1",
      when: { type: "look", target: "sign1", maxAngleDeg: 35, maxDistance: 10 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "「一時停止」。止まった瞬間、背後で、シートベルトを締める音。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "ped",
      when: { type: "zone", center: [0, 1.6, 14], radius: 4 },
      actions: [
        { type: "visible", target: "pedestrian", visible: true },
        { type: "sound", sound: "whisper", at: { node: "pedestrian" }, volume: 0.5 },
        { type: "subtitle", text: "コースの真ん中に、人が立っている。ブレーキを踏む合図が、頭の中で、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "ped-gone",
      when: { type: "lookAway", target: "pedestrian", minAngleDeg: 75 },
      requires: ["ped"],
      actions: [
        { type: "visible", target: "pedestrian", visible: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "目を離した隙に、人は、いなくなった。助手席のあたりから、息づかい。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 80 },
      unless: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "耳元で、小さな声。「ここで、止まって」", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "course", on: false },
        { type: "lights", group: "end", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "instructor", visible: true },
        { type: "face", target: "instructor" },
        { type: "subtitle", text: "コースの照明が落ち、突き当たりだけが赤く点いた。指導員が、道の真ん中に立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "引き返す" },
      ],
    },
    {
      id: "brake",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "instructor" },
        { type: "sound", sound: "slam", at: "player", volume: 0.9 },
        { type: "shake", intensity: 0.08, duration: 1.5 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "「ブレーキ」。耳のすぐ後ろで、囁く声。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "instructor", maxAngleDeg: 22, maxDistance: 22 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "instructor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "instructor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "教習所コース",
          text: "翌朝、教習所の事務所が確認した。「その指導員は、十年前の事故で、亡くなっています」。\n教習原簿の本日の欄には、あなたの名前と、合格の印があった。",
        },
      ],
    })),
  ],
};
