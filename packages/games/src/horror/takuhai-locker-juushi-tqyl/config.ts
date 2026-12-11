import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「宅配ボックスの暗証番号」の演出データ。
 * interact 連鎖、zone 発火、人影 haisou / haisou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takuhai-locker-juushi-tqyl",
  title: "宅配ボックスの暗証番号",
  intro: [
    "夜のマンションの宅配ボックス室。",
    "遠くで、エレベーターの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "夜のマンション。宅配ボックスで、荷物を、受け取る。", duration: 5 },
        { type: "objective", text: "宅配ボックスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "takuhai", label: "宅配ボックスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "takuhai" }, volume: 0.6 },
        { type: "subtitle", text: "暗証番号を入れる。開いたのは、あなたの部屋ではなく、全く別のボックス。中に、荷物が、一つ。宛名は、あなた。", duration: 5 },
        { type: "objective", text: "テンキーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenkey", label: "テンキーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenkey" }, volume: 0.6 },
        { type: "subtitle", text: "荷物の送り状。送り主は、あなたの名前。品名は、「顔」。", duration: 5 },
        { type: "objective", text: "管理人の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kanri", label: "管理人の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanri" }, volume: 0.6 },
        { type: "subtitle", text: "管理人の窓のカーテンが、閉まっている。中から、荷物を、開ける音。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keijiM", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "keijiM" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の貼り紙。「宅配の不在票は、ありません。ずっと、いますか？」", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ボックスの奥で、荷物が、ごとり、と動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haisou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ボックスの列の端に、配達員の制服。帽子で、顔が見えない。荷物を、抱えたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haisou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haisou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haisou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての宅配ボックスが、一斉に開く。中から、無数の手が、荷物を、あなたへ、突き出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haisou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haisou2", visible: false },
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
        { type: "lights", group: "tb2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全てのボックスの鍵が、閉まる。荷物の中から、息遣いが、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tb2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haisou2", visible: true },
        { type: "move", target: "haisou2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haisou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haisou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haisou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "宅配ボックスの暗証番号",
          text: "「お荷物、お届けに、上がりました」\n翌朝、あなたの部屋の玄関に、宅配ボックスの鍵が、置かれていた。鍵の番号は、あなたの部屋番号。ボックスの中は、空だった。",
        },
      ],
    })),
  ],
};
