import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「市議会議事堂の傍聴席」の演出データ。
 * 議事録 gijiroku → touhyo → bochoseki → gicho の interact 連鎖、zone 発火の起立、人影 giin / giin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kokuritsu-gikai-bocho-wpbl",
  title: "市議会議事堂の傍聴席",
  intro: [
    "議会後の議場。",
    "高い天井に、足音の反響が、残る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.025 },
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
        { type: "subtitle", text: "議会後の議場。傍聴席を整理する。", duration: 5 },
        { type: "objective", text: "議事録を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gijiroku", label: "議事録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gijiroku" }, volume: 0.6 },
        { type: "subtitle", text: "出席者の欄に、物故者の名前。表決の結果は、「賛成　全員」。次の議題は、あなたの処遇。", duration: 5 },
        { type: "objective", text: "投票ボタンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "touhyo", label: "投票ボタンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "touhyo" }, volume: 0.6 },
        { type: "subtitle", text: "投票ボタンの「賛成」の灯りが、一つずつ点く。数は、議席の数を、超える。", duration: 5 },
        { type: "objective", text: "傍聴席を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bochoseki", label: "傍聴席を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bochoseki" }, volume: 0.6 },
        { type: "subtitle", text: "傍聴席の柵の内側に、あなたの座る席。名札が、すでに、置かれている。", duration: 5 },
        { type: "objective", text: "議長席を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gicho", label: "議長席を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "gicho" }, volume: 0.6 },
        { type: "subtitle", text: "議長席の木槌が、一度、勝手に、鳴る。「可決」。全員の拍手。", duration: 5 },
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
        { type: "subtitle", text: "議場の全員が、同時に、起立する。椅子の軋む音。拍手が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "giin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "議員席の最後列に、黒い背広が、並ぶ。全員、手を挙げたまま、顔が、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "giin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "giin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "giin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "議長席の暗がりから、木槌を持った影が、立ち上がる。「異議なし」と、声が、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "giin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "giin2", visible: false },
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
        { type: "lights", group: "gi", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "傍聴席の柵が、開く。議員が、全員で、あなたを囲む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gi", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "giin2", visible: true },
        { type: "move", target: "giin2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "giin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "giin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "giin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "市議会議事堂の傍聴席",
          text: "「全会一致」\n翌朝の議事録には、あなたの処遇を、全会一致で可決したと記されていた。傍聴席の最前列に、あなたの名札が、置かれたままだった。",
        },
      ],
    })),
  ],
};
