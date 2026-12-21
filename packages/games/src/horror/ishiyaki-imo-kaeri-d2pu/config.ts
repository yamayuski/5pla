import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「焼き芋屋台の夜回り」の演出データ。
 * interact 連鎖、zone 発火、人影 uriko / uriko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ishiyaki-imo-kaeri-d2pu",
  title: "焼き芋屋台の夜回り",
  intro: [
    "寒い夜の路地。",
    "遠くで、犬の遠吠え。",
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
        { type: "subtitle", text: "寒い夜の住宅街。焼き芋の屋台を、手伝う。", duration: 5 },
        { type: "objective", text: "屋台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yatai", label: "屋台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "yatai" }, volume: 0.6 },
        { type: "subtitle", text: "石焼き釜の焼き芋を割る。中身が、赤黒い。湯気に、人の匂い。", duration: 5 },
        { type: "objective", text: "石焼き釜を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kama2", label: "石焼き釜を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kama2" }, volume: 0.6 },
        { type: "subtitle", text: "屋台の釜から、熱い石が一つ、転がる。石に、爪の跡。", duration: 5 },
        { type: "objective", text: "スピーカーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "spk", label: "スピーカーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "spk" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーの声が、あなたの声に、変わる。同じ呼び込みを、繰り返す。", duration: 5 },
        { type: "objective", text: "電柱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denchu", label: "電柱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "denchu" }, volume: 0.6 },
        { type: "subtitle", text: "電柱の影に、風呂敷。ひとりでに、もぞもぞと、動く。", duration: 5 },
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
        { type: "subtitle", text: "遠くから、「いしやーきいもー」と、間延びした声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "uriko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "電柱の下に、頬被りの売り子。夜道なのに、大きな風呂敷を、背負っている。中身が、動いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "uriko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "uriko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "uriko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "スピーカーが、爆音で、鳴り響く。風呂敷が、ほどけ、中から、無数の、黒い手が、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "uriko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "uriko2", visible: false },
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
        { type: "lights", group: "ii", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "路地の街灯が、順に、消える。「いしやーきいもー」の声が、四方から、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ii", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "uriko2", visible: true },
        { type: "move", target: "uriko2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "uriko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uriko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uriko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "焼き芋屋台の夜回り",
          text: "「ひとつ、いかが」\n翌朝、屋台は消えていた。釜の跡に、あなたの手袋が、焼け焦げて、残っていた。",
        },
      ],
    })),
  ],
};
