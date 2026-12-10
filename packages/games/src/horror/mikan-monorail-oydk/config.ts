import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「みかん山のモノレール」の演出データ。
 * モノレール monorail → container → hatsuden → stove の interact 連鎖、zone 発火の消灯、人影 nouka / jouno、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mikan-monorail-oydk",
  title: "みかん山のモノレール",
  intro: [
    "収穫期のみかん山。",
    "遠くで、波の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "収穫期の傾斜地。モノレール終点小屋に、泊まる。", duration: 5 },
        { type: "objective", text: "モノレールを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monorail", label: "モノレールを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "monorail" }, volume: 0.6 },
        { type: "subtitle", text: "無人のモノレールが、上がってきて、止まる。座席に、土のついた、足跡。", duration: 5 },
        { type: "objective", text: "コンテナを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "container", label: "コンテナを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "container" }, volume: 0.6 },
        { type: "subtitle", text: "コンテナのみかんが、全て、皮が剥かれている。実は、一粒も、残っていない。", duration: 5 },
        { type: "objective", text: "発電機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hatsuden", label: "発電機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hatsuden" }, volume: 0.6 },
        { type: "subtitle", text: "発電機が、止まる音と同時に、斜面の下から、軌条を、叩く音が、近づく。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stove", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの上のやかんが、勝手に、沸く。窓に、手の形の、湯気。", duration: 5 },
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
        { type: "subtitle", text: "小屋の灯りが、斜面から、順に、消える。軌条が、軋み、車両が、下から、上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nouka", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の隅に、農家の影。コンテナに腰かけ、みかんを、一つ、ゆっくり、皮を剥き続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nouka", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nouka", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jouno", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗い斜面の方から、モノレールの軌条を、這う人影。みかんの皮の匂いが、濃くなる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jouno", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jouno", visible: false },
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
        { type: "lights", group: "mm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "軌条の上を、何かが、歩く音が、続く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jouno", visible: true },
        { type: "move", target: "jouno", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jouno", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jouno" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jouno" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "みかん山のモノレール",
          text: "「収穫、おつかれさま」\n翌朝、モノレールの終点に、あなたのみかん籠が、残されていた。皮だけが、積まれていて、実は、一粒もなかった。",
        },
      ],
    })),
  ],
};
