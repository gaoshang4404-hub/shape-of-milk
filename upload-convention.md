# SHAPE OF MILK — 产品上传命名规范

目标:你按规范整理图 + 填一张表 → 我直接读取,生成 `products.ts` 条目、压缩放图、上架。
核心原则:**一个产品 = 一个文件夹;标签取值必须能 1:1 对上官网**。

---

## 一、代号对照表(全程只用这些值,别自创)

| 维度 | 官网真实值(表格里直接填这个) | 文件名短代号(若把标签写进文件夹名用这个) |
|---|---|---|
| **Color** | Beige / Camel / Grey / Black / White / Red / Pink / Brown / Multicolour / Navy | beige / camel / grey / black / white / red / pink / brown / multi / navy |
| **Material** | Natural Fibres / Woven & Straw / Synthetic | natural / straw / synthetic |
| **Shape** | Baseball Cap / Bucket Hat / Newsboy Cap / Sculptural Hat / Beanie / Floppy Hat / Boater | baseball / bucket / newsboy / sculptural / beanie / floppy / boater |
| **Lifestyle** | Active & Sporty / Everyday & City / Holiday & Getaway / Play & Experiment | active / city / holiday / play |
| **New** | 是 / 否 | 加 `-new` 代表新品,不加代表否 |

规则:
- **多值用 `+`**:两色 `black+brown`;两个场景 `city+holiday`。
- **绝不用** `/`、空格、中文标点做分隔。
- 大小写不敏感,但建议全小写。

---

## 二、方案 A(✅ 推荐:文件夹 + 一张总表)

最省心、好改、不怕打错。标签填在表格里(直接填官网真实值)。

### 文件夹结构
```
待上传/
├─ 26SS-01_lace-bucket-hat/     ← 文件夹名 = SKU_简短英文名
│   ├─ 01.jpg                   ← 01 = 封面/主图
│   ├─ 02.jpg                   ← 其余 = 产品详情图集
│   └─ 03.jpg
├─ 26SS-02_folded-ear-beanie/
│   ├─ 01.jpg
│   └─ 02.jpg
└─ products.csv                 ← 总表(见下)
```

### 总表 products.csv(每行一个产品)
```
sku,          name_cn,        name_en,           price, color, material,       shape,        lifestyle,              new
26SS-01,      蕾丝渔夫帽,      Lace Bucket Hat,   0,     Black, Synthetic,      Bucket Hat,   Everyday & City,        yes
26SS-02,      耳朵堆堆帽,      Folded-Ear Beanie, 0,     Black, Synthetic,      Beanie,       Play & Experiment,      yes
```
- `lifestyle` 要多选就用 `+`:`Everyday & City+Holiday & Getaway`
- 价格未定填 `0` 或留空
- sku 要和文件夹名前缀**完全一致**(我靠它把表和图对上)

> 为什么推荐这个:填表格比记长文件名容易、能下拉校验不打错、多选和改标签都方便、名称/价格一并解决。

---

## 三、方案 B(你原思路:标签编进文件夹名)

看名字就懂,但名字长、改标签要重命名、名称价格仍需另存。

### 文件夹名格式
```
SKU_颜色_材质_形状_场景[_new]
```
用**短代号**,多值 `+`。例:
```
待上传/
├─ 26SS-01_black_synthetic_bucket_city_new/
│   ├─ 01.jpg
│   └─ 02.jpg
├─ 26SS-05_beige_straw_bucket_holiday_new/
│   ├─ 01.jpg
│   └─ info.txt      ← 放 名称/价格(文件夹名塞不下的)
```
`info.txt` 内容示例:
```
name_cn=草编帽
name_en=Woven Straw Hat
price=0
```

### 你草案修正后的正确写法
```
❌ 2026-02-01-黑/棕-nature-baseball-everyday
✅ 26SS-01_black+brown_natural_baseball_city_new/   （文件夹名）
   └─ 01.jpg, 02.jpg ...
```

---

## 四、通用约定(两方案都适用)

1. **封面**:每个文件夹里 `01` 就是主图/封面,其余按 `02、03…` 排序进详情图集。
2. **图片不用你压缩**:原图(哪怕 5000×8000 大图)直接放,我上架时统一裁切压缩成站内尺寸。
3. **SKU 要稳定唯一**:建议 `季节-序号`(如 `26SS-01`、`26AW-07`),别用日期当唯一号;想记录日期就单列 `date` 放表里。
4. **放到指定文件夹**:统一丢进项目根目录的 `待上传/`,我从那里读。
5. **删改**:改标签 → 方案A 改表格一格 / 方案B 重命名文件夹;加图 → 丢进对应文件夹即可。

---

## 五、我这边怎么接

你整理好 `待上传/` 后,我会:
1. 读 `products.csv`(或文件夹名)解析每款的 4 维标签 + 名称价格;
2. 读每个文件夹的图,`01` 设封面、其余设详情图集;
3. 压缩导出到 `public/images/products/<sku>/`;
4. 生成并写入 `products.ts`(带 color/material/shape/lifestyle/isNew 字段);
5. 若筛选逻辑还没接,一并把 `Product` 类型和 Store 筛选改成读真实字段。
