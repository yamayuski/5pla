import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「堀の橋の見張り番」の演出データ。
 * 通行帳 tsuukou → chouchin2 → hashi → oke の interact 連鎖、zone 発火の水音、人影 tsukounin / kappa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kokaisen-kappa-zkzu",
  title: "堀の橋の見張り番",
  intro: [
    "城下の堀端の夜。",
    "遠くで、水の跳ねる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.05, 0.045], density: 0.04 },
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
        { type: "subtitle", text: "城下の堀端。橋の見張り番を、務める。", duration: 5 },
        { type: "objective", text: "通行帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsuukou", label: "通行帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsuukou" }, volume: 0.6 },
        { type: "subtitle", text: "帳面の「渡った者」が、「戻った者」より、一人多い。その一人の名前の欄が、空白。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chouchin2", label: "提灯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chouchin2" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の火が、水に濡れたように、青く、燃える。橋の方から、ぴちゃぴちゃと、足音。", duration: 5 },
        { type: "objective", text: "窓から橋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hashi", label: "窓から橋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hashi" }, volume: 0.6 },
        { type: "subtitle", text: "橋の上に、濡れた足跡が、続く。小屋の戸口まで。足跡は、小さな、水かきの形。", duration: 5 },
        { type: "objective", text: "水桶を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "oke", label: "水桶を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "oke" }, volume: 0.6 },
        { type: "subtitle", text: "水桶の水面が、波立つ。手の形の泡が、ぷくぷくと、桶の底から、昇ってくる。", duration: 5 },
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
        { type: "subtitle", text: "小屋の外の堀の水が、ざあ、と、盛り上がる音。戸が、濡れていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuukounin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の橋の上に、手ぬぐいを被った人影。欄干から、水面を、覗き込んだまま。足元が、濡れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuukounin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuukounin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kappa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓から、緑がかった、濡れた腕が、ぬっと入る。皿のように、窪んだ頭。水の滴る口が、あなたの名前を呼ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kappa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kappa2", visible: false },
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
        { type: "lights", group: "kp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "戸の下から、水が、染み入る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kappa2", visible: true },
        { type: "move", target: "kappa2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kappa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kappa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kappa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "堀の橋の見張り番",
          text: "「相撲、とろう」\n翌朝、橋の通行帳には、渡った者の数が、一人増えていた。氏名の欄には、濡れた指で、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
