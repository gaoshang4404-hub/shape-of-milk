# SHAPE OF MILK — 产品分类 SOP + 固定词汇表（Controlled Vocabulary）

**唯一事实来源(Source of Truth)**:官网 Store 页的筛选选项(代码在 `src/app/store/page.tsx` 的 `FILTER_OPTIONS`)。
词典里的值必须和它**逐字一致**;要增删任何值,必须同时改官网筛选和本词典,二者永不漂移。

> 重要结论:官网**真正用于筛选**的只有 4 个字段 —— **Color / Material / Shape / Lifestyle**(外加 New 开关)。
> 你示例里的 Hat Style / Occasion 已并入 Shape / Lifestyle;Silhouette / Crown / Brim 官网不筛选,列为"选填描述字段"。

---

## 第一部分:核心字段(官网筛选用 · 必填 · 词典固定)

### 1. Color（主色;必填）
| 允许值 | Beige · Camel · Grey · Black · White · Red · Pink · Brown · Multicolour · Navy |
|---|---|
**判断依据**:取帽子**主色**。双色/多色且无明显主色 → `Multicolour`。拿不准 → 留空(见规则 2)。

### 2. Material（主体面料;必填）— 官网只有 3 个粗分类
| 允许值 | 归入什么 |
|---|---|
| **Natural Fibres** | 羊毛、毛毡、棉、羊绒、针织毛线等天然纤维 |
| **Woven & Straw** | 草编、拉菲草、纸编等编织材质 |
| **Synthetic** | 尼龙、涤纶、科技布、PU、人造革等合成材质 |

**判断依据**:看帽身主体面料归入上面 3 类之一。
⚠️ **皮革(真皮)** 官网暂无对应桶 —— 若有皮革款,先标 `Unknown`,并告诉我是否要给官网加 `Leather` 选项。
⚠️ 面料照片最易看错,不确定 → 留空,别猜。

### 3. Shape（帽型;必填）= 你说的 "Hat Style"
| 允许值 | Baseball Cap · Bucket Hat · Newsboy Cap · Sculptural Hat · Beanie · Floppy Hat · Boater |
|---|---|
**判断依据(速查)**:
- 圆顶无檐针织 → `Beanie`
- 下翻窄檐、桶形 → `Bucket Hat`
- 前檐鸭舌、棒球/鸭舌构造 → `Baseball Cap`
- 八片拼接、报童 → `Newsboy Cap`
- 平顶硬挺草帽 → `Boater`
- 大软檐、垂坠 → `Floppy Hat`
- 非常规/强造型/实验性结构 → `Sculptural Hat`

> 现状说明:我已确认在用的有 Bucket Hat / Beanie / Baseball Cap(26 新季)。
> Newsboy / Floppy / Boater 为官网现有选项但尚未见实物 —— 你可确认后保留或删减。
> ❗想加 Beret / Fedora / Cloche 等新帽型:要先在官网筛选里加该选项,本词典才能用。

### 4. Lifestyle（使用情境/风格;必填;可多选）= 你说的 "Occasion"
| 允许值 | Active & Sporty · Everyday & City · Holiday & Getaway · Play & Experiment |
|---|---|
**映射参考**:Everyday→`Everyday & City`;Travel→`Holiday & Getaway`;运动→`Active & Sporty`;造型/趣味/实验→`Play & Experiment`。
⚠️ 官网无 "Formal / Art & Event" —— 正式/艺术场合款暂归 `Everyday & City` 或 `Play & Experiment`,或告诉我是否加新选项。

### 5. New（新品开关;必填）
`yes` / `no`。

---

## 第二部分:扩展描述字段（选填 · 官网暂不筛选 · 用于内部编目/详情文案）

> 这几项**不进官网筛选**,但对 SOM 这种雕塑感品牌,做内部资料库或将来加高级筛选很有用。
> 要用就当选填;嫌麻烦可整段跳过。值已按 SOM 风格删减。

### Silhouette（廓形）
`Rounded · Sculptural · Asymmetrical · Voluminous · Elongated · Slouchy`

### Crown（帽冠）
`High · Low · Rounded · Flat · Pinched`

### Brim（帽檐）
`Wide · Narrow · Curved · Flat · Upturned · Downturned · Brimless`

### Material Detail（细分材质,选填）
`Wool · Wool Felt · Knit · Cotton · Straw · Raffia · Nylon · Technical Fabric · Leather`
(填这个也要同时在上面的 3 个粗分类里选一个,粗分类才是官网筛选依据。)

---

## 第三部分:字段通用规则（每个字段都适用）

1. **只能选词典里的值**,不能自由发挥;拼写、大小写、`&` 和空格都要和词典一致。
2. **没有明确判断依据时,填 `Unknown` 或留空,不许猜**(尤其 Material)。
3. **同款可多个标签,但每个标签都必须来自对应字段的词典**(多值用 `+` 连接,如 `Everyday & City+Holiday & Getaway`)。
4. **词典即边界**:要新增/删除任何值,先改官网筛选选项,再更新本词典 —— 永不各改各的。
5. **核心 4 字段尽量填满**;`Unknown` 只是临时态,上架前应补齐。

---

## 第四部分:填写示例（26 新季 6 款,核心字段)

| SKU | name_en | Color | Material | Shape | Lifestyle | New |
|---|---|---|---|---|---|---|
| 26SS-01 | Lace Bucket Hat | Black | Synthetic | Bucket Hat | Everyday & City | yes |
| 26SS-02 | Folded-Ear Beanie | Black | Synthetic | Beanie | Play & Experiment | yes |
| 26SS-03 | Neck Flap Cap | Black | Natural Fibres | Baseball Cap | Everyday & City | yes |
| 26SS-05 | Woven Straw Hat | Beige | Woven & Straw | Bucket Hat | Holiday & Getaway | yes |
| 26SS-06 | M-Beanie | Black | Natural Fibres | Beanie | Everyday & City | yes |
| 26SS-07 | O-Ring Beanie | Grey | Natural Fibres | Beanie | Everyday & City | yes |

(含扩展字段的完整示例,可在接入 CSV 模板时一并给出。)

---

## 附:字段 → 官网对照速查

| 你的原始字段 | 本 SOP 处理 | 官网字段 |
|---|---|---|
| Hat Style | 改用官网值 | **Shape** ✅筛选 |
| Occasion | 映射 | **Lifestyle** ✅筛选 |
| Material | 归并为 3 粗分类(细分转选填) | **Material** ✅筛选 |
| (你漏了) | 补上 | **Color** ✅筛选 |
| Silhouette / Crown / Brim | 保留为选填描述 | ❌官网不筛选 |
