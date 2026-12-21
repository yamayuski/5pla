import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「老人ホームの夜勤巡回」の演出データ。
 * 巡回表 junkai → call9 → kuruma → menkai の interact 連鎖、zone 発火のコール音、人影 ojii / ojii2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shinsatsu-roujin-home-n3pt",
  title: "老人ホームの夜勤巡回",
  intro: [
    "老人ホームの夜勤。",
    "遠くの部屋から、寝息と、咳。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
  fog: { color: [0.09, 0.09, 0.08], density: 0.03 },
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
        { type: "subtitle", text: "夜勤の巡回。各部屋を数える。", duration: 5 },
        { type: "objective", text: "巡回表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "junkai", label: "巡回表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junkai" }, volume: 0.6 },
        { type: "subtitle", text: "表の二十一行目。「203号室　入居者　あなた」。日付は、今夜。", duration: 5 },
        { type: "objective", text: "ナースコール盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "call9", label: "ナースコール盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "call9" }, volume: 0.6 },
        { type: "subtitle", text: "コール盤の全ランプが点灯。全て、同じ、一つの部屋から。あなたの部屋の番号。", duration: 5 },
        { type: "objective", text: "車椅子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kuruma", label: "車椅子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "廊下の車椅子が、ゆっくり、動き出す。誰も座っていないのに、座面が、へこんでいる。", duration: 5 },
        { type: "objective", text: "面会記録を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "menkai", label: "面会記録を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "menkai" }, volume: 0.6 },
        { type: "subtitle", text: "面会記録に、毎晩、同じ名前。亡くなった入居者の、名前。「面会者　あなたの孫」。", duration: 5 },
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
        { type: "subtitle", text: "どの個室からも、ナースコールの、あの音。全ての扉が、少しずつ、開く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ojii", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たりに、寝間着の老人。背を向けて、壁に向かって、ずっと、手を振っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ojii", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ojii", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ojii2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗い個室から、ベッドごと押し出されて、横たわった何かが、ゆっくり、廊下を滑ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ojii2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ojii2", visible: false },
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
        { type: "lights", group: "rh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の奥から、車輪の音が、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ojii2", visible: true },
        { type: "move", target: "ojii2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ojii2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ojii2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ojii2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "老人ホームの夜勤巡回",
          text: "「入居者　21名」\n翌朝、203号室のベッドに、あなたの白衣が、畳まれていた。ネームプレートは、入居者の名札に、変わっていた。",
        },
      ],
    })),
  ],
};
