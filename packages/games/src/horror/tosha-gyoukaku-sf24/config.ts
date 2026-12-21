import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「埠頭の検疫所」の演出データ。
 * interact 連鎖、zone 発火、人影 kensa-kaku / kensa-kaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tosha-gyoukaku-sf24",
  title: "埠頭の検疫所",
  intro: [
    "夜の埠頭。",
    "貨物船の、汽笛。",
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
        { type: "subtitle", text: "夜の検疫所。乗組員の、確認を、行う。", duration: 5 },
        { type: "objective", text: "検疫書類を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kensa", label: "検疫書類を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kensa" }, volume: 0.6 },
        { type: "subtitle", text: "名簿は十二人。計測機は、十三人目の体温を、表示している。零度。", duration: 5 },
        { type: "objective", text: "体温計測機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "taion", label: "体温計測機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "taion" }, volume: 0.6 },
        { type: "subtitle", text: "消毒槽の水が、波打つ。足跡だけが、槽を、横切っている。", duration: 5 },
        { type: "objective", text: "消毒槽を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shoudoku", label: "消毒槽を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "shoudoku" }, volume: 0.6 },
        { type: "subtitle", text: "船舶無線から、「全員、降りた」と、直後に、「まだ、一人、残っている」。", duration: 5 },
        { type: "objective", text: "船舶無線を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "senmusen", label: "船舶無線を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "senmusen" }, volume: 0.6 },
        { type: "subtitle", text: "書類の署名欄に、濡れた指の跡。名前の位置に、あなたの名前。", duration: 5 },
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
        { type: "subtitle", text: "桟橋に、足音の列。名簿の人数より、一歩、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kensa-kaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "桟橋から、乗組員が、列になって、降りてくる。最後の一人だけ、影が、足元から、逆向きに、伸びている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kensa-kaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kensa-kaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kensa-kaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "体温計測機が、爆音で、鳴る。最後の乗組員が、数センチの距離で、無表情に、口を開ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kensa-kaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kensa-kaku2", visible: false },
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
        { type: "lights", group: "tg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "検疫所の入口が、検疫中の、ランプに変わり、施錠される。足音の列が、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kensa-kaku2", visible: true },
        { type: "move", target: "kensa-kaku2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kensa-kaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensa-kaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensa-kaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "埠頭の検疫所",
          text: "「にゅうこく、します」\n翌朝、検疫書類の乗組員数は、一人多いまま、承認されていた。承認印は、あなたのものだった。",
        },
      ],
    })),
  ],
};
