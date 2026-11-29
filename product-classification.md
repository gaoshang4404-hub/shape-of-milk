# SHAPE OF MILK — 产品分类标注表

> 用途:给 `SOM产品图` 里的产品按官网筛选维度打标签,供之后统一上传到店铺。
> 标签取值**必须**和官网下拉选项逐字一致(见下方对照),否则筛选不生效。
> 多图产品:同一产品的多张图都进"产品详情(gallery)",第 1 张作封面(cover)。
>
> **当前范围**:本次只处理「26 新季」6 款(下方第一节,已完成);2021–2025 等其余年份/系列按要求暂缓。

## 官网分类维度(允许取值)

| 维度 | 可选值 |
|---|---|
| **Color** | Beige · Camel · Grey · Black · White · Red · Pink · Brown · Multicolour · Navy |
| **Material** | Natural Fibres(天然纤维:羊毛/棉/草编归此或下一项) · Woven & Straw(编织/草编) · Synthetic(合成/科技面料) |
| **Shape** | Baseball Cap · Bucket Hat · Newsboy Cap · Sculptural Hat · Beanie · Floppy Hat · Boater |
| **Lifestyle** | Active & Sporty · Everyday & City · Holiday & Getaway · Play & Experiment |
| **New** | 新品开关(true/false) |

⚠️ **材质最易看错**,下表材质列凡标 `⚠️复核` 的,请你对照实物确认。

---

## 一、26 新季系列 `26SOM pics`(当前主推,已逐张看图分类)✅

共 6 款,每款一个文件夹,文件夹内所有图 = 该产品详情图集。

| SKU | 中文名 | EN Name | 图片数 | Color | Material | Shape | Lifestyle | New |
|---|---|---|---|---|---|---|---|---|
| SOM-BFH01 | 蕾丝渔夫帽 | Lace Bucket Hat | 18 | Black | Synthetic ⚠️复核 | Bucket Hat | Everyday & City | ✅ |
| SOM-BFH02 | 耳朵堆堆帽 2.0 | Folded-Ear Beanie | 13 | Black | Synthetic ⚠️复核 | Beanie | Play & Experiment | ✅ |
| SOM-BFH03 | 羊毛护颈鸭舌帽 | Neck Flap Cap | 11 | Black | Natural Fibres(羊毛) | Baseball Cap | Everyday & City | ✅ |
| SOM-BFH05 | 草编帽 | Woven Straw Hat | 14 | Beige | Woven & Straw | Bucket Hat | Holiday & Getaway | ✅ |
| SOM-BFH06 | 面膜脸毛线冷帽 | M-Beanie | 11 | Black | Natural Fibres(毛线) | Beanie | Everyday & City | ✅ |
| SOM-BFH07 | 圈圈帽 | O-Ring / Donut Beanie | 6 | Grey | Natural Fibres(棉质) ⚠️复核 | Beanie | Everyday & City | ✅ |

> 备注:`SOM-BFH04` 在文件夹中缺失(未提供)。
> Lifestyle 可多选:BFH07 也很贴 `Active & Sporty`(搭卫衣街头风);BFH03 护颈款也可加 `Holiday & Getaway`。

### 逐款图集清单(folder = detail gallery)

- **SOM-BFH01 Lace Bucket Hat** — 黑色荷叶边/蕾丝饰边渔夫帽。
  路径:`26SOM pics/SOM-BFH01 蕾丝渔夫帽 Lace Bucket Hat/`(18 张)
- **SOM-BFH02 Folded-Ear Beanie** — 黑色软帽,顶部折叠"兔耳"造型。
  路径:`26SOM pics/SOM-BFH02 耳朵堆堆帽2.0 Folded-Ear Beanie/`(13 张)
- **SOM-BFH03 Neck Flap Cap** — 黑色羊毛鸭舌帽带护颈片。
  路径:`26SOM pics/SOM-BFH03 羊毛护颈鸭舌帽 Neck Flap Cap/`(11 张)
- **SOM-BFH05 Woven Straw Hat** — 原色草编桶帽。
  路径:`26SOM pics/SOM-BFH05 草编帽 Woven Straw Hat/`(14 张)
- **SOM-BFH06 M-Beanie** — 黑色毛线冷帽,灰色菱格 + 水钻点缀。
  路径:`26SOM pics/SOM-BFH06 面膜脸毛线冷帽   M-Beanie/`(11 张)
- **SOM-BFH07 O-Ring / Donut Beanie** — 浅灰针织冷帽,黑色涂鸦线条。
  路径:`26SOM pics/SOM-BFH07 圈圈帽 O-Ring:Donut Beanie/`(6 张)

### 可直接接入 products.ts 的数据(26 新季 6 款)

```ts
// 图片需先导出/压缩到 public/images/products/... 再把 image 路径替换为站内路径
{ id: "som-bfh01", name: "Lace Bucket Hat",  price: 0, image: "", isNew: true,
  color: "Black", material: "Synthetic",     shape: "Bucket Hat",  lifestyle: ["Everyday & City"] },
{ id: "som-bfh02", name: "Folded-Ear Beanie", price: 0, image: "", isNew: true,
  color: "Black", material: "Synthetic",     shape: "Beanie",      lifestyle: ["Play & Experiment"] },
{ id: "som-bfh03", name: "Neck Flap Cap",    price: 0, image: "", isNew: true,
  color: "Black", material: "Natural Fibres", shape: "Baseball Cap", lifestyle: ["Everyday & City"] },
{ id: "som-bfh05", name: "Woven Straw Hat",  price: 0, image: "", isNew: true,
  color: "Beige", material: "Woven & Straw",  shape: "Bucket Hat",  lifestyle: ["Holiday & Getaway"] },
{ id: "som-bfh06", name: "M-Beanie",         price: 0, image: "", isNew: true,
  color: "Black", material: "Natural Fibres", shape: "Beanie",      lifestyle: ["Everyday & City"] },
{ id: "som-bfh07", name: "O-Ring Beanie",    price: 0, image: "", isNew: true,
  color: "Grey",  material: "Natural Fibres", shape: "Beanie",      lifestyle: ["Everyday & City"] },
```

---

## 二、其余文件夹 — 范围概览(待你确认是否纳入)

`SOM产品图` 共 **503 张**图,除上面 26 新季外,其余大多是**散图**(文件名不含产品信息,如 `_DSC2276.jpg`),需要我**逐张看图、把散图归并成产品**才能分类,工作量很大。而且其中不少并非当前在售的店铺 SKU:

| 文件夹 | 内容 | 图片数(约) | 是否建议上店铺 |
|---|---|---|---|
| `26SOM pics` | 26 新季 6 款(已分类)| 73 | ✅ 当前主推 |
| `2025` | 散图(含 `_DSC/1230xxx` 系列)| 36 | ⚠️ 需归并,较新可考虑 |
| `2024` | 散图(`_DSC2xxx`)| 37 | ⚠️ 需归并 |
| `2023` | `2023 ss` / `2023 aw` 两季 | — | ⚠️ 需归并 |
| `2022` | `2022 ss:01` / `2022 AW:02` | — | ⚠️ 旧季,多半售罄 |
| `2021` | 散图(拍摄原图)| 17 | ⚠️ 最旧 |
| `SOM联名/形象款/其他配饰` | 联名 / 形象大片 / 售罄 / 配饰 | — | ❌ 形象/售罄/联名多不上架 |
| `其他饰品` | 配饰(非帽子)| 15 | ❌ Shape 维度不适用帽型 |

**建议**:先只做 `26SOM pics`(当前在售),其余按你指定的"年份/是否仍在售"再逐步归并。全部 503 张都归并分类也能做,只是耗时较多。
