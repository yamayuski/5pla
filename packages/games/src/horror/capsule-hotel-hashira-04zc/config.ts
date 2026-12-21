import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カプセルホテルの隣の寝息」の演出データ。
 * interact 連鎖、zone 発火、人影 tonari / tonari2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "capsule-hotel-hashira-04zc",
  title: "カプセルホテルの隣の寝息",
  intro: [
    "終電後のカプセルホテル。",
    "遠くで、誰かの寝返り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "終電後のカプセルホテル。自分のカプセルに、入る。", duration: 5 },
        { type: "objective", text: "あなたのカプセルを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "pod", label: "あなたのカプセルを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "pod" }, volume: 0.6 },
        { type: "subtitle", text: "隣のカプセルの寝息が、自分の呼吸と、同じ間隔。息を止めると、隣も、止まる。", duration: 5 },
        { type: "objective", text: "隣のカプセルを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "pod2", label: "隣のカプセルを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pod2" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの鍵が、一つ、足りない。あなたのロッカーの、中から、鍵を、回す音。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "locker4", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "locker4" }, volume: 0.6 },
        { type: "subtitle", text: "隣のカプセルのカーテンに、手形。内側から、押している。", duration: 5 },
        { type: "objective", text: "非常灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijoutou", label: "非常灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hijoutou" }, volume: 0.6 },
        { type: "subtitle", text: "非常灯が、一瞬、消える。闇の中、全てのカーテンが、揺れている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隣から、咳払いが、一つ。自分の咳と、同じ音だった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tonari", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たりに、パジャマの人影。一つ一つのカプセルのカーテンを、開けては、閉めている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tonari", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tonari", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tonari2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのカプセルのカーテンが、一斉に開く。無数の寝息が、止まり、全員が、起き上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tonari2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tonari2", visible: false },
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
        { type: "lights", group: "cs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "隣のカプセルの扉が、ゆっくり、開く。出口の側の通路が、人で、塞がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tonari2", visible: true },
        { type: "move", target: "tonari2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tonari2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonari2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonari2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カプセルホテルの隣の寝息",
          text: "「相部屋ですよ」\n翌朝、ホテルの清掃員は、あなたのカプセルの中に、二人分の、温もりを、見つけた。隣は、ずっと、空室だった。",
        },
      ],
    })),
  ],
};
