import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「避難所の体育館」の演出データ。
 * interact 連鎖、zone 発火、人影 hinan-hito / hinan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hinanjo-taiikukan-4wiw",
  title: "避難所の体育館",
  intro: [
    "台風の夜の体育館。",
    "雨が、屋根を、叩く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "台風の夜。避難所を、見回る。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo2", label: "名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo2" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数、四十二名。毛布の数、四十三枚。一枚の下が、膨らんでいる。", duration: 5 },
        { type: "objective", text: "毛布の列を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "moufu", label: "毛布の列を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "moufu" }, volume: 0.6 },
        { type: "subtitle", text: "防災ラジオが、点く。「現在、避難所に、おられる方は、四十三名です」", duration: 5 },
        { type: "objective", text: "給水タンクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyuusui", label: "給水タンクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kyuusui" }, volume: 0.6 },
        { type: "subtitle", text: "給水タンクの水が、全て、濁っている。水面に、無数の、髪が、浮く。", duration: 5 },
        { type: "objective", text: "防災ラジオを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "radio2", label: "防災ラジオを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "radio2" }, volume: 0.6 },
        { type: "subtitle", text: "体育館の天井から、ぽたり、と、雨漏り。落ちる音が、足音に、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "外で、雨が、屋根を、叩く。その中に、中から、毛布を、叩く、小さな音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hinan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "体育館の奥、毛布をかぶって、座る人影。雨音に合わせて、前後に、ゆっくり、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hinan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hinan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hinan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "毛布の列が、一斉に、めくれる。中から、濡れた、無数の人影が、這い出して、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hinan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hinan-hito2", visible: false },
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
        { type: "lights", group: "ht", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "体育館の照明が、一つずつ、落ちる。毛布の列が、全て、あなたの方を、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ht", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hinan-hito2", visible: true },
        { type: "move", target: "hinan-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hinan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "避難所の体育館",
          text: "「ここ、いていい？」\n翌朝、台風が過ぎた体育館に、避難者は、四十三名、いた。名簿には、四十二名しか、書かれていなかった。",
        },
      ],
    })),
  ],
};
