import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「活版印刷所の組版」の演出データ。
 * interact 連鎖、zone 発火、人影 katsuji-hito / katsuji-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "katsuban-insatsu-c4j8",
  title: "活版印刷所の組版",
  intro: [
    "夜の印刷所。",
    "活字の触れ合う、小さな音。",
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
        { type: "subtitle", text: "夜の印刷所。活字を、拾って、組む。", duration: 5 },
        { type: "objective", text: "活字ケースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jiketsu", label: "活字ケースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jiketsu" }, volume: 0.6 },
        { type: "subtitle", text: "組版の文章が、今夜の、あなたの行動を、記録している。「活字を拾って、組版を作る」。", duration: 5 },
        { type: "objective", text: "印刷機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "insatsuki", label: "印刷機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "insatsuki" }, volume: 0.6 },
        { type: "subtitle", text: "校正刷りの赤字。「ここで、背後を、振り向く」。まだ、振り向いていない。", duration: 5 },
        { type: "objective", text: "校正刷りを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kouseizuri", label: "校正刷りを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kouseizuri" }, volume: 0.6 },
        { type: "subtitle", text: "インク壺の中に、黒い、指の跡。黒いインクが、床に、足跡を、描く。", duration: 5 },
        { type: "objective", text: "インク壺を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "inku", label: "インク壺を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "inku" }, volume: 0.6 },
        { type: "subtitle", text: "印刷機が、ひとりでに、回り出す。吐き出される紙は、全て、あなたの、顔写真。", duration: 5 },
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
        { type: "subtitle", text: "活字ケースから、かちゃり、と、一本、勝手に、拾い上げられた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "katsuji-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "活字棚の陰、前掛けの人影が、活字を、拾っている。拾う指が、墨で、真っ黒。顔は、活字の、ように、逆さ文字。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "katsuji-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "katsuji-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "katsuji-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の全ての活字が、一斉に、弾け飛ぶ。空中で、「あなたの死」という文字列に、並ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "katsuji-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "katsuji-hito2", visible: false },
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
        { type: "lights", group: "ki", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "印刷所の戸が、インクで、固まる。校正刷りに、次の行が、書き足される。「そして、誰もいなくなった」。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ki", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "katsuji-hito2", visible: true },
        { type: "move", target: "katsuji-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "katsuji-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "katsuji-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "katsuji-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "活版印刷所の組版",
          text: "「校了」\n翌朝、印刷所の組版には、あなたの、名前の活字が、組み込まれていた。最後の一行の、結びに。",
        },
      ],
    })),
  ],
};
