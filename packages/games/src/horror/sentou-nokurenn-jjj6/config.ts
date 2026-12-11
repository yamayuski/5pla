import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃業した銭湯の脱衣所の体重計」の演出データ。
 * 体重計 taijuu2 → kago → massage → bandai の interact 連鎖、zone 発火の湯気、人影 nyuuyokusha / nyuuyokusha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentou-nokurenn-jjj6",
  title: "廃業した銭湯の脱衣所の体重計",
  intro: [
    "廃業が決まった銭湯。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.065, 0.055], density: 0.04 },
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
        { type: "subtitle", text: "廃業が決まった銭湯。最後の、見回り。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taijuu2", label: "体重計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "taijuu2" }, volume: 0.6 },
        { type: "subtitle", text: "体重計の針が、あなたより十キロ重い。もう一人が、乗っている。見えない、誰かが。", duration: 5 },
        { type: "objective", text: "脱衣かごを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kago", label: "脱衣かごを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "脱衣かごの全てに、濡れた衣服。持ち主を示す札は、全て、あなたの名前。", duration: 5 },
        { type: "objective", text: "マッサージ椅子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "massage", label: "マッサージ椅子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "massage" }, volume: 0.6 },
        { type: "subtitle", text: "マッサージ椅子が、ひとりでに、動き出す。座面が、人の、形に、沈んでいる。", duration: 5 },
        { type: "objective", text: "番台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bandai", label: "番台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "bandai" }, volume: 0.6 },
        { type: "subtitle", text: "番台に、置かれた、湯銭。硬貨の枚数は、あなたの年齢。料金の札に「お代は、頂戴しました」。", duration: 5 },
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
        { type: "subtitle", text: "曇りガラスの向こうの湯船から、一斉に、人が立ち上がる音。湯気が、脱衣所へ、流れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nyuuyokusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "浴室の曇りガラスに、人影が、一つ。湯船に、浸かっているはずもないのに、ずっと、肩まで、沈んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nyuuyokusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nyuuyokusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nyuuyokusha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "番台の奥から、湯上がりの客が、のそりと立つ。濡れた足跡が、床を、あなたの足元まで、伸びている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nyuuyokusha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nyuuyokusha2", visible: false },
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
        { type: "lights", group: "sn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "浴室の戸が、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nyuuyokusha2", visible: true },
        { type: "move", target: "nyuuyokusha2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nyuuyokusha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nyuuyokusha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nyuuyokusha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃業した銭湯の脱衣所の体重計",
          text: "「ご来店、ありがとうございました」\n翌朝、銭湯の番台に、湯銭が一人分、置かれていた。脱衣かごには、あなたの衣服が、濡れて入っていた。",
        },
      ],
    })),
  ],
};
