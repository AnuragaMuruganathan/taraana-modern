// AUTO-GENERATED asset manifest.
//
// Every photograph used across the site is registered here. To swap in approved
// academy photography later, change CDN_BASE (or replace individual `src`
// values with local `/images/...` paths) — no component needs to be touched.
//
// Current imagery: Creative Commons licensed photography of Indian classical
// dance, Hindustani music and yoga, sourced from Wikimedia Commons and
// re-encoded to WebP.

export const CDN_BASE = "https://cdn.jsdelivr.net/gh/AnuragaMuruganathan/taraana-assets@v1/images";

export type Media = {
  /** Fully-qualified image URL. */
  src: string;
  /** Intrinsic width in pixels — prevents cumulative layout shift. */
  width: number;
  /** Intrinsic height in pixels. */
  height: number;
  /** Descriptive alternative text for assistive technology. */
  alt: string;
  /** Inline base64 LQIP shown while the full image decodes. */
  blurDataURL: string;
};

const m = (
  slug: string,
  width: number,
  height: number,
  alt: string,
  blurDataURL: string,
): Media => ({ src: `${CDN_BASE}/${slug}.webp`, width, height, alt, blurDataURL });

export const media = {
  ensemble01: m("ensemble-01", 1600, 1067, "Tabla and sitar players performing together in an open courtyard", "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACQAQCdASoKAAcABIByJYgAAlFKrDAA+gq2xG0uHMz4IxXuZyJcxpTdnFRP1Ft8t8WYAA=="),
  ghungroo01: m("ghungroo-01", 1100, 1661, "Kathak dancer in a saffron costume mid-pose against a dark stage", "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAAAQAgCdASoKAA8ABIByJbACdAEPAu6fOVgAAP71aUoOdaQxznJDiFl60of3s7anbkCoQStT+H3TURQAAAA="),
  ghungroo02: m("ghungroo-02", 1280, 720, "Ghungroo ankle bells resting beside fresh marigold flowers", "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAADwAQCdASoKAAYABIByJagCdAELUM3BBQAA/XgaIa9GaU+WaSLBk6R1NsUd1ILM4wAAAA=="),
  ghungroo03: m("ghungroo-03", 596, 471, "Close view of a dancer’s feet wearing ghungroo ankle bells", "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoKAAgABIByJbACdACR+FMAAP7y4tK0A5yxyIsWOTSQbtGM8P74/L9Lim8XL4X7jPaEeAAA"),
  harmonium01: m("harmonium-01", 1600, 1302, "Hand-pumped harmonium used to accompany Hindustani vocal practice", "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAABQAgCdASoKAAgABIByJZACdEf/gevuvKqex8AAyXQWRIgY/0LUpHnSxBgdNrqKEBe6CVJ2xhGvQ336kQAAAA=="),
  kathakContemp01: m("kathak-contemp-01", 1063, 1023, "Kathak dancer with arms raised in a silhouetted stage pose", "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAABQAQCdASoKAAoABIByJZwABYwAAP7xZUrnnxTM5jTOa7AA"),
  kathakContemp02: m("kathak-contemp-02", 874, 1280, "Portrait of a Kathak dancer in traditional costume and jewellery", "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAABwAQCdASoKAA8ABIByJQAAS2gJAAD+8YCGMd7aCWix/A7n2uJ3WSH+MuC2r3vw5gG8sSzn460WND1D+noyDvdhWsEAAA=="),
  kathakContemp04: m("kathak-contemp-04", 853, 1280, "Kathak dancer mid-chakkar with her costume flaring outward", "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACwAQCdASoKAA8ABIByJaAAApwA+WrAAP7xFO4kzMe/EmqWZpwT02qBsIZg5YZQS/fzY6WB8S4TFN8nv/3q0cv0fTSAAA=="),
  kathakGroup01: m("kathak-group-01", 1600, 1067, "Group of Kathak dancers holding a formation under stage lights", "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoKAAcABIByJbAAAubMq+EaAAD+7uchXU/pWlXMPId+Rj9qf2aOZN/GoRWf8qOsPxoN7ew3rAAAAA=="),
  kathakGroup02: m("kathak-group-02", 1600, 1067, "Ensemble of Kathak dancers performing in bright classical costumes", "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoKAAcABIByJbACdAELX82BdwAA/u+GGcc6otKjx87nbs/dBaRb0f3sUJq2zxIT7dqQvFx+hW/AAA=="),
  kathakGroup03: m("kathak-group-03", 1100, 1650, "Three Kathak dancers performing a synchronised sequence", "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAAAQAgCdASoKAA8ABIByJbAC7AEPChXJJvdQAP70LBXiZ45krqlTrrctT7D9zNDYvXEdlXRLCErnktH66jRJnu3bKAA="),
  kathakGroup04: m("kathak-group-04", 1600, 1067, "Kathak ensemble spread across a lit performance stage", "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoKAAcABIByJbACdAEO4dCCWAD+71NTTF/pIQ85vViwsYbjQ/jm7J0EVq5FyhqN56L52sx4AAA="),
  kathakGroup05: m("kathak-group-05", 1600, 1067, "Kathak dancers with arms lifted in an opening stage tableau", "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAAAQAgCdASoKAAcABIByJZQC7AEPEFZB7aQAAP7xgZb4jrOxf1vuV+Gktw7ZdmLSMeJx3nr63dwQAA=="),
  kathakPortrait01: m("kathak-portrait-01", 770, 1025, "Kathak dancer twirling in a blue lehenga on a darkened stage", "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAACwAQCdASoKAA0ABIByJYgAAlxEv1UwAP70kZvrc+0NXqKV53agYAc/g1ugauMAZa8oQTwPSAAV2fVnXo5GAAAA"),
  kathakPortrait02: m("kathak-portrait-02", 1100, 1653, "Kathak dancer in a green and gold costume holding an abhinaya pose", "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAwAgCdASoKAA8ABIByJaACdADcPNko0u4QAAD+8YEnd2P0z4/Mh5fBtsCbFFblVNqndtvXuZ5foA1K1joRaI/tgc0iNRXgbj0kJAAA"),
  kathakPortrait03: m("kathak-portrait-03", 1100, 1650, "Kathak dancer in deep red costume standing in sam position", "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoKAA8ABIByJQBOgBugwLqAAP7xhPRFq7OMhKCp68OaIWXs51jbpiDjLM1/oZVTUi4YTPwA"),
  kathakPortrait04: m("kathak-portrait-04", 1100, 1650, "Expressive Kathak abhinaya portrait in red and gold costume", "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACwAQCdASoKAA8ABIByJYwAAlw/eu4wAP7tJ+gD+FO/vCSd5qFblEJoEaGCwolDGb+Jl191hzarYOcnOMeAAA=="),
  kathakPortrait05: m("kathak-portrait-05", 685, 960, "Kathak dancer in an orange costume caught mid-spin", "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoKAA4ABIByJZACdH8AF8L0tz0AAP7yXMlu0YPe9dmRET2IiWCBJ58hwN7VNE34ua9cdjHoadWfmIGxN9fpa+zugSAnr7wAAAA="),
  kathakTatkar: m("kathak-tatkar", 1600, 898, "Dancer’s feet in tatkar footwork wearing rows of ghungroo bells", "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACQAQCdASoKAAYABIByJZgCdADViGAA/p9rRiNRLF3MjtvNB8X/AJdQGqIOkulvI1aBGmRAAAA="),
  kathakWide01: m("kathak-wide-01", 1600, 1067, "Kathak dancer in blue and orange costume on a dark stage", "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoKAAcABIByJZAAAp1qbAYAAP7tJ88gKYdouYLWQmLMcJ7G+3yBAzhfAAA="),
  kathakWide02: m("kathak-wide-02", 1600, 1067, "Kathak dancer performing a solo recital under warm stage light", "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoKAAcABIByJQBdgBtkEzAAAP70MtpY/DR68LCCvtAOSwC4WGMPwAAA"),
  kathakWide03: m("kathak-wide-03", 1600, 1067, "Close portrait of a dancer forming a hasta mudra with her hand", "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoKAAcABIByJYwCdADhleu3oAD+7NZZFqj4kOxkKn1279tHhOHZMcx6vzFJauWqlun38L0EQAA="),
  kathakWide04: m("kathak-wide-04", 1600, 1067, "Kathak artist in performance costume and traditional jewellery", "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAACwAQCdASoKAAcABIByJbACsADb5nqkAP7NgrZwpL5AU4wwDLmVV0xy+2jWf03IRUJBMzwVdgXG42n9yczoAAAA"),
  kathakWide05: m("kathak-wide-05", 950, 631, "Kathak dancer seated in a graceful concluding pose", "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoKAAcABIByJZgCdADyfwiuAP70Mjrp9FdErg0IzMPDxfvLyCsbQyxyu1ODfHwUAHVUAAAA"),
  mudra01: m("mudra-01", 1100, 880, "Sculpted wall of classical Indian hand mudras", "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACwAQCdASoKAAgABIByJYwCdADZlONAAPhYSOX43uJnQj5+yk51PuZZZhE/C8EG/e7ggjMREiYgAA=="),
  portraitStudio01: m("portrait-studio-01", 1200, 1167, "Kathak dancer in a sweeping pose photographed against a plain backdrop", "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoKAAoABIByJYwCdADbYdXLLAAA/vOCcOB6eIJ2+uGx7FSqY/Y/BywvU//tdGfQDOrkO0BP/g66E6ahrHwQyD+9iVrRzNWIAAA="),
  sitar01: m("sitar-01", 955, 682, "Sitar player performing in dramatic low light", "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoKAAcABIByJZwAAud3WRo6AP70m9bx/Tb0ZpinRA7g3qkoep2egIAA"),
  sitar02: m("sitar-02", 1100, 1650, "Musicians playing sitar and tabla in a heritage courtyard", "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACwAQCdASoKAA8ABIByJYgCdAEDlU9AAOID8uUr8b0SmZxQhuCIPVtlGehIpGGHmwTRYYjWsm74CFkrlpIAAA=="),
  stage01: m("stage-01", 1100, 2168, "Black and white study of a classical dancer in an angular pose", "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoKABQAPyV6tFGuJ6UisAgBwCSJaQAAW+zIuwgfeAAA/u561SzqbixS7p/F2ncO82KXpz2YmCrj6D60sonnDqO/8Li4gAAA"),
  stage02: m("stage-02", 1600, 1067, "Classical dance ensemble performing under coloured stage lighting", "data:image/webp;base64,UklGRjIAAABXRUJQVlA4ICYAAABQAQCdASoKAAcABIByJZQABDOAAP7w/undfXCHhYGQd4zizKtgAA=="),
  tabla01: m("tabla-01", 1100, 1465, "Tabla player seated at his drums during a practice session", "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADQAQCdASoKAA0ABIByJaACdADcH1MaYAD87FLj0pQ/wKVmYloJzLpdmkCgg2yxhK3+R9bV0Suzn7/CWm9xLFyjvDBVcOgA"),
  tabla02: m("tabla-02", 1600, 1067, "Tabla and percussion ensemble accompanying a live recital", "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoKAAcABIByJbACdAELKYs9dgAA/s7uadSLdEDyTPKnc9CnqIDNaxkQuDigGPQ5R3fWF3KgfbzAAAAA"),
  tablaDetail01: m("tabla-detail-01", 1600, 1067, "Close view of a pair of tabla drums on a concert stage", "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADQAQCdASoKAAcABIByJYgCdAELXtiEgAD+6jFUB1Wy165l7dlN9nL/HvfBfO4oAAA="),
  tablaDetail02: m("tabla-detail-02", 1600, 1032, "Percussionist seated with tabla and dholak before a performance", "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoKAAYABIByJQBdgB6UazShEAAAzjH7w3xsDBqMN+77ix1IDAO6rNDLROlztylAAAA="),
  tanpura01: m("tanpura-01", 1100, 1467, "A pair of tanpura gourds used as a drone in Hindustani music", "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoKAA0ABIByJYgCdAD6FC+2lQAA/msj0lWhjqDixFsTng3UmeO36zpNIU+auIWLnTzj492SjvEzoLAAAAA="),
  tanpura02: m("tanpura-02", 1600, 1106, "Hindustani vocalist accompanying herself on the tanpura", "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAAAQAgCdASoKAAcABIByJbACdAD7FvOQYGacAPaP2UnbzwDY+BV5YV29KsbwhWlbNBTsmkqaNlGyF3qL5bIaAAAA"),
  tanpura03: m("tanpura-03", 1100, 1527, "Musician tuning a tanpura before a classical concert", "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoKAA4ABIByJagCdAEQFUDoOoAA/uwBFJGsnFlsf/CoeeBT5mwc5FOYmLKjimzDZU+15T/+7bbCVkunRLZhys8FFskmgWsqZR/AAA=="),
  vocal02: m("vocal-02", 1600, 1067, "Hindustani vocalist performing with tanpura and microphone", "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACwAQCdASoKAAcABIByJYgCdADa+NwAAP7xmsdse3fC3xUKXfvl5OrPyRlkMn9jRdFOIeMCQAAAAA=="),
  vocal04: m("vocal-04", 1280, 914, "Hindustani classical vocalist mid-recital with a tanpura", "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACQAQCdASoKAAcABIByJbACdAB/eoAAzhN8eC/hasLFp9VKhkLM3aVCdxKnSXg59XBXsWKK1/J4n91x0ztAAA=="),
  vocal06: m("vocal-06", 1100, 1650, "Vocalist holding a tanpura, singing in a raga performance", "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoKAA8ABIByJbACdAClJvJuulAAAP7yNHsqe+CiCAu/VxHEk0sGW8oSxqcHnN2/kqEKruo5cnKrLA6VDKM5nNF66yZEsDm0dB1RRVgXKfoq39XduLi6moAA"),
  yoga01: m("yoga-01", 1600, 1200, "Small group practising yoga asanas in an open-air pavilion", "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACQAQCdASoKAAgABIByJQAAXwnnCWAA/raczN0IrHlzpiqPeMzBVT6OJjKidmr6U4+Pay7j+AA="),
  yoga02: m("yoga-02", 1600, 1068, "Dancer-like yoga balance held against an open horizon", "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoKAAcABIByJZQCdADZYQrDAAD87wJmGKosupRS2P3bcAFkZMvBeQJi6VOk8kZKYnZTR7EAAAA="),
  yoga03: m("yoga-03", 1600, 1200, "Advanced arm-balance asana held with steady control", "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoKAAgABIByJYgCdGuAAkilOKAAzJPfcq9PWhew0SFa5bBlWegNa2nEznUMLKUAAAA="),
  yogaClass01: m("yoga-class-01", 1600, 1068, "Students seated cross-legged during a group yoga session in India", "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoKAAcABIByJQBYdiICpP/A1QAA/ofqKxrqylXsCm98Eo9TbEbKY+VGrEQATxkPAPHBK4VGYwAAAA=="),
  yogaDancer01: m("yoga-dancer-01", 1600, 1337, "Natarajasana, the dancer’s pose, held in a woodland clearing", "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoKAAgABIByJaACdADZmJAqAP7dnwZAZgfWe8zyYTZF2jVJf7ZnTaX/3CCDCDYONePbmAAA"),
  yogaDancer02: m("yoga-dancer-02", 600, 900, "Studio study of Natarajasana, the lord-of-the-dance yoga pose", "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoKAA8ABIByJZQC7ADdNMvjQAAA/qnyKyDbzpqtBd44WZfJXCStZmQ4stXPP3EagAA="),
  yogaDancer04: m("yoga-dancer-04", 960, 1280, "Natarajasana balance practised outdoors on a mat", "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAABwAQCdASoKAA0ABIByJYgAAk5gAADMh520ARo61zPYD6TE8jSN11GJgHz3FkPYAAA="),
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;
