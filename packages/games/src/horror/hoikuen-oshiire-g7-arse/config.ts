import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃園の園舎の昼寝部屋」の演出データ。
 * interact 連鎖、zone 発火、人影 ho-hito / ho-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikuen-oshiire-g7-arse",
  title: "廃園の園舎の昼寝部屋",
  intro: [
    "廃園の夜。",
    "遠くで、童謡が、途切れ途切れに。",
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
        { type: "subtitle", text: "取り壊し前の見学。昼寝部屋へ入る。", duration: 5 },
        { type: "objective", text: "布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "布団の一つが、すこし、上下している。寝息が、聞こえる。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "オルガンが、一音だけ、鳴る。鍵盤は、誰も、触っていない。", duration: 5 },
        { type: "objective", text: "オルガンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "organ", label: "オルガンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "organ" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの襖の隙間から、小さな目が、ひとつ、のぞく。", duration: 5 },
        { type: "objective", text: "出席簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shusseki", label: "出席簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "shusseki" }, volume: 0.6 },
        { type: "subtitle", text: "出席簿の最後に、新しい名前。あなたの名前に、丸がついている。", duration: 5 },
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
        { type: "subtitle", text: "布団が、七つ。出席簿には、八人。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ho-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の奥、小さな人影。布団の上に、正座して、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ho-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ho-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ho-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れの襖が開く。小さな人影が、無数、あふれて、這い寄る。「みーつけた」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ho-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ho-hito2", visible: false },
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
        { type: "lights", group: "ho", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の戸が、閉まる。布団が、全部、ゆっくり、あなたを向いて、起き上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ho", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ho-hito2", visible: true },
        { type: "move", target: "ho-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ho-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ho-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ho-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃園の園舎の昼寝部屋",
          text: "「せんせい、おきてるよ」\n翌朝、解体業者が、昼寝部屋の布団の列を見る。一番端の布団に、大人の靴が、ひとつ。",
        },
      ],
    })),
  ],
};
