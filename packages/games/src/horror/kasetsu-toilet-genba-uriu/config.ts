import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「仮設トイレの列」の演出データ。
 * interact 連鎖、zone 発火、人影 kasetsu-sagyo / kasetsu-sagyo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasetsu-toilet-genba-uriu",
  title: "仮設トイレの列",
  intro: [
    "夜の工事現場。",
    "遠くで、扉が、閉まる。",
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
        { type: "subtitle", text: "夜の工事現場。仮設トイレを、点検する。", duration: 5 },
        { type: "objective", text: "仮設トイレの扉を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tobira", label: "仮設トイレの扉を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tobira" }, volume: 0.6 },
        { type: "subtitle", text: "点検表の「使用中」欄。全室、チェックが、入っている。誰が、使っている。", duration: 5 },
        { type: "objective", text: "点検表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenken", label: "点検表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tenken" }, volume: 0.6 },
        { type: "subtitle", text: "隣の個室から、ノックが、二回。ここは、空室のはず。", duration: 5 },
        { type: "objective", text: "工具箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kobako", label: "工具箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kobako" }, volume: 0.6 },
        { type: "subtitle", text: "工具箱の中に、錆びた、鍵の束。トイレの番号札が、全部、揃っている。", duration: 5 },
        { type: "objective", text: "清掃バケツを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bucket", label: "清掃バケツを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "バケツの水が、赤く、濁っている。底に、ヘルメット。", duration: 5 },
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
        { type: "subtitle", text: "扉を開けると、中から、誰かが、ちょうど、出ていった、気配。便座が、温かい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kasetsu-sagyo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "詰所の窓の外、ヘルメットの作業員が、閉じた扉の前で、じっと、立っている。ノックを、続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kasetsu-sagyo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kasetsu-sagyo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kasetsu-sagyo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "仮設トイレの扉が、一斉に、開く。中から、泥だらけの作業員が、何人も、這い出てくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kasetsu-sagyo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kasetsu-sagyo2", visible: false },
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
        { type: "lights", group: "kt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "詰所の戸が、外から、がちゃり、と、施錠される。トイレの扉が、全部、内側から、叩かれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kasetsu-sagyo2", visible: true },
        { type: "move", target: "kasetsu-sagyo2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kasetsu-sagyo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kasetsu-sagyo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kasetsu-sagyo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "仮設トイレの列",
          text: "「あいてますか」\n翌朝、仮設トイレの列は、一室、増えていた。使用中の札が、掛かっていた。",
        },
      ],
    })),
  ],
};
