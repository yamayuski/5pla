import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保育園の延長保育」の演出データ。
 * interact 連鎖、zone 発火、人影 sensei / sensei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikushi-owari-xshb",
  title: "保育園の延長保育",
  intro: [
    "夜の保育園。",
    "遠くで、子守唄。",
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
        { type: "subtitle", text: "夜の保育園。最後の園児を、迎えが来るまで見守る。", duration: 5 },
        { type: "objective", text: "名札掛けを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nafuda", label: "名札掛けを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nafuda" }, volume: 0.6 },
        { type: "subtitle", text: "名札が、一枚、増えている。あなたの名前が、ひらがなで、書かれている。", duration: 5 },
        { type: "objective", text: "積み木棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsumiki", label: "積み木棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsumiki" }, volume: 0.6 },
        { type: "subtitle", text: "積み木が、高く積み上がっている。てっぺんは、天井に届く高さ。", duration: 5 },
        { type: "objective", text: "お昼寝布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "futon", label: "お昼寝布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "お昼寝布団が、人の形に、ふくらんでいる。寝息が、二人分。", duration: 5 },
        { type: "objective", text: "連絡帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "renraku", label: "連絡帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "renraku" }, volume: 0.6 },
        { type: "subtitle", text: "連絡帳に、「お迎え：来ません」。筆跡は、見覚えのある、あなたの字。", duration: 5 },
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
        { type: "subtitle", text: "点呼の声が、ひとりでに、響く。返事をする声が、一つ、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sensei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "布団の脇に、エプロン姿の保育士。園児の枕元に、座り、子守唄を、口の動かないまま、歌っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sensei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sensei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sensei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての布団から、小さな手が、一斉に起き上がる。エプロンの人影が、迎えにきた、と笑って、駆け寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sensei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sensei2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "遊戯室の扉が、小さな手の力で、内側から、閉ざされる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sensei2", visible: true },
        { type: "move", target: "sensei2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sensei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保育園の延長保育",
          text: "「せんせい、おむかえ、きたよ」\n翌朝、園の名札掛けに、あなたの名札が、ひとつ、増えていた。",
        },
      ],
    })),
  ],
};
