import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製材所の丸鋸」の演出データ。
 * interact 連鎖、zone 発火、人影 seizai-hito / seizai-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seizai-maruno-tw5n-q01s",
  title: "製材所の丸鋸",
  intro: [
    "夜の製材所。",
    "鋸の回転音。",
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
        { type: "subtitle", text: "夜の製材所。機械を、止めて回る。", duration: 5 },
        { type: "objective", text: "丸鋸を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "maruno", label: "丸鋸を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "maruno" }, volume: 0.6 },
        { type: "subtitle", text: "丸鋸の歯の隙間に、爪が、一枚、挟まっている。まだ、赤い。", duration: 5 },
        { type: "objective", text: "原木を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "genboku", label: "原木を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "genboku" }, volume: 0.6 },
        { type: "subtitle", text: "原木の切り口に、年輪が、目鼻の配置で、並んでいる。", duration: 5 },
        { type: "objective", text: "製材品を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "seizai", label: "製材品を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "seizai" }, volume: 0.6 },
        { type: "subtitle", text: "製材品の札が、すべて、あなたの背丈と、同じ寸法。", duration: 5 },
        { type: "objective", text: "おが屑の山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ogakuzu", label: "おが屑の山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ogakuzu" }, volume: 0.6 },
        { type: "subtitle", text: "おが屑が、盛り上がる。下で、何かが、呼吸している。", duration: 5 },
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
        { type: "subtitle", text: "鋸の回る音が、止まる前に、一度、人の悲鳴に聞こえた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seizai-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "積まれた原木の陰、前掛けの人影。袖から、血が、おが屑に、染みている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seizai-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seizai-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seizai-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "丸鋸が、全開で、回る。人影が、目前に、現れる。顔が、半分、挽かれて、ない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seizai-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seizai-hito2", visible: false },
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
        { type: "lights", group: "sz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "工場の大扉が、ごうん、と、閉じる。丸鋸が、全て、一斉に、回り始める。床のレールが、ひとりでに、あなたへ向かって、動く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seizai-hito2", visible: true },
        { type: "move", target: "seizai-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seizai-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seizai-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seizai-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製材所の丸鋸",
          text: "「そろそろ、挽くか」\n翌朝、製材所の出荷伝票に、規格外の、人型の材が、一本、追加されていた。",
        },
      ],
    })),
  ],
};
