import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「河川敷の花火の後片付け」の演出データ。
 * 進行表 shinko → radio5 → cooler → tsutsu の interact 連鎖、zone 発火のカウントダウン、人影 yukata / yukata2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasen-hanabi-xgj8",
  title: "河川敷の花火の後片付け",
  intro: [
    "花火大会の後の河川敷。",
    "遠くで、川の水音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.035, 0.05], density: 0.035 },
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
        { type: "subtitle", text: "花火大会の後。ゴミ拾いの当番を、始める。", duration: 5 },
        { type: "objective", text: "進行表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shinko", label: "進行表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinko" }, volume: 0.6 },
        { type: "subtitle", text: "進行表の最終項目。「21:30　特大尺玉・来場者様へ」。来場者は、あなた、一人。", duration: 5 },
        { type: "objective", text: "ラジカセを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "radio5", label: "ラジカセを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio5" }, volume: 0.6 },
        { type: "subtitle", text: "ラジカセから、観客のどよめき。終わった花火の、実況が、流れている。", duration: 5 },
        { type: "objective", text: "クーラーボックスを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cooler", label: "クーラーボックスを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "クーラーボックスの中。濡れた浴衣が、一枚。川の匂いが、した。", duration: 5 },
        { type: "objective", text: "打上げ筒を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsutsu", label: "打上げ筒を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "tsutsu" }, volume: 0.6 },
        { type: "subtitle", text: "打上げ筒が、一本、あなたの方へ、向きを変える。導火線に、火が、ついている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "スピーカーが、カウントダウンを始める。「十、九、八……」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yukata", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "テントの外の闇に、浴衣の女。手に持った線香花火が、一つも、落ちない。顔は、ずっと、うつむいている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yukata", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yukata", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yukata2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "川面から、浴衣の人々が、静かに、上がってくる。全員が、あなたの方へ、花火の筒を向ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yukata2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yukata2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "テントを囲む闇に、浴衣の影が、並ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yukata2", visible: true },
        { type: "move", target: "yukata2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yukata2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukata2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukata2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "河川敷の花火の後片付け",
          text: "「三、二、一」\n翌朝、河川敷の砂利に、焼け焦げた円形の跡があった。中心に、あなたの靴だけが、残されていた。",
        },
      ],
    })),
  ],
};
