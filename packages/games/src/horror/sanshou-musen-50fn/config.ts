import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山小屋の無線当番」の演出データ。
 * 無線 musen9 → meibo5 → stove5 → yuki9 の interact 連鎖、zone 発火の壁を叩く音、人影 tozan / tozan2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sanshou-musen-50fn",
  title: "山小屋の無線当番",
  intro: [
    "吹雪の山小屋。",
    "風が、窓を、ゆっくり、揺らす。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.12, 0.12, 0.14], density: 0.04 },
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
        { type: "subtitle", text: "吹雪の山小屋。定時交信をする。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "musen9", label: "無線機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen9" }, volume: 0.6 },
        { type: "subtitle", text: "無線の応答。「こちら昨日の宿泊者。今、小屋の前。開けてください」。声は、あなたの声。", duration: 5 },
        { type: "objective", text: "宿泊者名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo5", label: "宿泊者名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo5" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の全員に、下山済みの印。なのに、今夜の宿泊数は、十二。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "stove5", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "stove5" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの薪が、勝手に、燃え尽きる。小屋の温度が、雪の外より、下がっていく。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yuki9", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yuki9" }, volume: 0.6 },
        { type: "subtitle", text: "窓ガラスの結露に、指で書かれた文字が、浮かぶ。「あと一人」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の外壁を、無数の手が、順に、叩いていく。ひとつの方向から、回るように。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tozan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の吹雪の中に、ザックの登山者が、一人。凍った顔で、こちらを向いて、ずっと立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tozan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tozan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tozan2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が吹き破られ、雪とともに、凍った手が入ってくる。全員分の足跡を、引きずって。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tozan2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tozan2", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "吹雪の音に、足音が混じる。玄関から、ひとつだけ、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tozan2", visible: true },
        { type: "move", target: "tozan2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tozan2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tozan2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tozan2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山小屋の無線当番",
          text: "「本日の宿泊　12」\n翌春、雪解けの山小屋で、名簿の十三人目に、あなたの名前が見つかった。日付は、昨日のままだった。",
        },
      ],
    })),
  ],
};
