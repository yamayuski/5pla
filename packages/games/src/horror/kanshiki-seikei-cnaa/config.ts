import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鑑識課の遺留品倉庫」の演出データ。
 * 証拠棚 tana2 → fukuro → shashin2 → daichou2 の interact 連鎖、zone 発火の消灯、人影 shitai / kanshiki、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kanshiki-seikei-cnaa",
  title: "鑑識課の遺留品倉庫",
  intro: [
    "警察署の地下。",
    "冷たい空調の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.045, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "警察署の地下。遺留品を、棚卸しする。", duration: 5 },
        { type: "objective", text: "証拠棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tana2", label: "証拠棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tana2" }, volume: 0.6 },
        { type: "subtitle", text: "棚の証拠袋が、全て、同じ品物。あなたの腕時計。日付は、全部、違う。", duration: 5 },
        { type: "objective", text: "証拠袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "fukuro", label: "証拠袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "fukuro" }, volume: 0.6 },
        { type: "subtitle", text: "袋の中身が、手の中で、変わる。今は、あなたの鍵。ラベルは、「被害者所持品」。", duration: 5 },
        { type: "objective", text: "写真を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shashin2", label: "写真を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shashin2" }, volume: 0.6 },
        { type: "subtitle", text: "現場写真。倒れている人物の顔に、あなたの、今の服装の、反射。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daichou2", label: "台帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "daichou2" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の担当者欄。全部、あなたの名前。最後の行に、事件名が、まだ、空白で、あなたの、足音。", duration: 5 },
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
        { type: "subtitle", text: "保管庫の棚の列が、奥から、順に、暗くなる。ビニール袋の擦れる音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shitai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "台の上に、白い布をかけた、人の形。布の下で、胸が、上下している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shitai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shitai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanshiki", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の奥から、白い防護服の人影。手袋の指から、黒い液体が、滴る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanshiki", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanshiki", visible: false },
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
        { type: "lights", group: "kn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "どこかの袋から、携帯の着信音が、鳴り続ける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanshiki", visible: true },
        { type: "move", target: "kanshiki", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanshiki", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanshiki" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanshiki" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鑑識課の遺留品倉庫",
          text: "「鑑定結果」\n翌朝、棚卸しの結果が、報告された。「不足一点」。台帳の欄外に、あなたの名前と、「未発見」。",
        },
      ],
    })),
  ],
};
