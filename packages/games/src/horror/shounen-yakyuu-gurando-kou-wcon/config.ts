import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜のグラウンドの素振り」の演出データ。
 * interact 連鎖、zone 発火、人影 yakyuubu / yakyuubu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shounen-yakyuu-gurando-kou-wcon",
  title: "夜のグラウンドの素振り",
  intro: [
    "夜のグラウンド。",
    "遠くで、風が吹く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜のグラウンド。自主練の素振りを、百回する。", duration: 5 },
        { type: "objective", text: "バットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bat2", label: "バットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "bat2" }, volume: 0.6 },
        { type: "subtitle", text: "素振りを数える。五十回目で、後ろから、五十一と、声。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "benchG", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "benchG" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチに、ユニフォームが、たたんで、置かれている。背番号は、あなたの、年齢。", duration: 5 },
        { type: "objective", text: "ナイター照明を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "naita", label: "ナイター照明を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "naita" }, volume: 0.6 },
        { type: "subtitle", text: "ナイター照明が、一基ずつ、消える。闇の中、バットの風切り音だけ、増える。", duration: 5 },
        { type: "objective", text: "ボールかごを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ballkago", label: "ボールかごを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ballkago" }, volume: 0.6 },
        { type: "subtitle", text: "ボールかごのボールに、全て、顔が、描かれている。目が、動く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "素振りの音が、闇に、吸われる。数える声が、一つ、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yakyuubu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "バックネットの向こうに、ユニフォームの人影。バットを、構え、素振りをしている。数を、数える声が、一拍遅れて、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yakyuubu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yakyuubu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yakyuubu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ナイター照明が、全灯する。グラウンドの全ての影が、バットを、構え、あなたへ、振りかぶる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yakyuubu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yakyuubu2", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全ての照明が、消える。素振りの音が、あなたの周りを、囲む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yakyuubu2", visible: true },
        { type: "move", target: "yakyuubu2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yakyuubu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yakyuubu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yakyuubu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜のグラウンドの素振り",
          text: "「あと、一回」\n翌朝、グラウンドに、バットが一本、残されていた。グリップの先に、あなたの名前と、「九十九」の数字が、刻まれていた。",
        },
      ],
    })),
  ],
};
