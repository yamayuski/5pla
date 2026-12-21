import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃車解体ヤードの夜番」の演出データ。
 * interact 連鎖、zone 発火、人影 untenshu5 / untenshu6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "haisha-zukan-n6r0",
  title: "廃車解体ヤードの夜番",
  intro: [
    "夜の廃車ヤード。",
    "金属の軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の廃車ヤード。夜番として、見回りに出る。", duration: 5 },
        { type: "objective", text: "廃車の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "haisha", label: "廃車の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "haisha" }, volume: 0.6 },
        { type: "subtitle", text: "廃車の一台に、ヘッドライトが点く。ナンバーは、あなたの車。助手席に、人影。", duration: 5 },
        { type: "objective", text: "クレーンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "crane", label: "クレーンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "crane" }, volume: 0.6 },
        { type: "subtitle", text: "クレーンが、ひとりでに、動く。吊られたのは、あなたの車と、同じ型の、潰れた一台。", duration: 5 },
        { type: "objective", text: "部品棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "buhin", label: "部品棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "buhin" }, volume: 0.6 },
        { type: "subtitle", text: "部品棚のバックミラーが、全部、あなたの背後を、映している。", duration: 5 },
        { type: "objective", text: "事務所の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado", label: "事務所の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "事務所の窓に、貼られた、あなたの免許証のコピー。「最終確認」の判子。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかで、ガラスが、きしむ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshu5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廃車の運転席に、人影。ハンドルを、握りしめ、潰れたフロントガラス越しに、あなたを、睨んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshu5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshu5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untenshu6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "廃車の全てのクラクションが、一斉に鳴り響く。潰れた車から、血まみれの運転手が、這い出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untenshu6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untenshu6", visible: false },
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
        { type: "lights", group: "hz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "クレーンが、出口の前に、廃車を落とす。ヤードの道が、鉄屑で、塞がれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untenshu6", visible: true },
        { type: "move", target: "untenshu6", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untenshu6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃車解体ヤードの夜番",
          text: "「解体、完了」\n翌朝、潰されたあなたの車の中から、あなたの腕時計が、まだ動いたまま、見つかった。",
        },
      ],
    })),
  ],
};
