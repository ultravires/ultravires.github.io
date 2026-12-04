---
title: 贷款买房
date: 2024-12-02 17:17:00
cover:
  text: 贷款买房
  # url: https://s2.loli.net/2024/12/06/aiuMCANY5DRj91f.webp
categories:
  - 程序人生
tags:
  - 公积金
  - 贷款
  - 计算器
banner:
  style: image
  blur: true
  wave: false
---

<script setup>
import { ref, computed } from 'vue'

const 月存缴额 = ref(2400)
const 缴存余额 = ref(50000)
const 缴存比例 = ref((8 / 100) + (8 / 100))
const 时间系数 = ref(1.2)
const 贷款年份 = ref(20)
const 贷款本金 = ref(1000000)
const 年利率 = ref(2.85 / 100)
const 贷款额度1 = computed(() => {
  return (月存缴额.value / 缴存比例.value) * (35 / 100) * 12 * 贷款年份.value
})
const 贷款额度2 = computed(() => {
  return (缴存余额.value) * 20 * 时间系数.value
})
const 等额本金 = computed(() => {
  return (贷款本金.value / (12 * 贷款年份.value)) + (贷款本金.value) * (年利率.value / 12)
})
</script>

本文整理武汉公积金贷款的可贷额度、契税与月供计算方式，并提供一个可交互的计算器：输入缴存基数、余额和贷款年限，即可快速估算。

---

> 今天温柔的风归功于昨天的雨。

## 公积金贷款

* [住房公积金贷款指南](https://gjj.wuhan.gov.cn/wsbsdt/bszn/dkyw/202304/t20230406_2182033.html)

* [中国人民银行关于下调个人住房公积金贷款利率的通知](https://www.gov.cn/zhengce/zhengceku/202405/content_6952232.htm)

| 基数  | 公司缴纳 8% | 个人缴纳 8% | 2024年2月预计存额 |
| :-----: | :-----------: | :-----------: | :-----------------: |
| 15000 | 1200        | 1200        | 50000             |

| 借款人缴存时间        | 缴存时间系数 |
| :---------------------: | :------------: |
| 6≤缴存时间≤12（月）   | 0.5          |
| 12＜缴存时间≤24（月） | 0.8          |
| 24＜缴存时间≤36（月） | 1            |
| 36＜缴存时间≤60（月） | 1.2          |
| 缴存时间＞60（月）    | 1.5          |

贷款额度 =（借款人公积金月缴存额 / 单位和个人缴存比例之和 + 配偶公积金月缴存额 / 单位和个人缴存比例之和）× 35％ × 12个月 × 贷款年限；

<div class="flex flex-col gap-2">
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">月存缴额</span>
    <input v-model="月存缴额" class="px-2 border" placeholder="月存缴额" />
  </label>
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">缴存比例</span>
    <input v-model="缴存比例" class="px-2 border" placeholder="缴存比例" />
  </label>
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">贷款年份</span>
    <input v-model="贷款年份" class="px-2 border" placeholder="贷款年份" />
  </label>
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">贷款额度</span>
    <input v-model="贷款额度1" class="px-2 border" placeholder="贷款额度" disabled>
  </label>
</div>

贷款额度 =（借款人公积金缴存余额 + 配偶公积金缴存余额）× 20倍 × 缴存时间系数。

<div class="flex flex-col gap-2">
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">缴存余额</span>
    <input v-model="缴存余额" class="px-2 border" placeholder="缴存余额" />
  </label>
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">时间系数</span>
    <input v-model="时间系数" class="px-2 border" placeholder="时间系数" />
  </label>
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">贷款额度</span>
    <input v-model="贷款额度2" class="px-2 border" placeholder="贷款额度" disabled>
  </label>
</div>

最高可贷款额度为两种计算方式取最低即 {{ Math.min(贷款额度1, 贷款额度2) }} 。

## 契税计算方式

* [关于促进房地产市场平稳健康发展有关税收政策的公告](https://www.gov.cn/zhengce/zhengceku/202411/content_6986750.htm)

"对个人购买家庭唯一住房（家庭成员范围包括购房人、配偶以及未成年子女，下同），面积为140平方米及以下的，减按1%的税率征收契税；面积为140平方米以上的，减按1.5%的税率征收契税。"

契税 = 房屋总价 × 1%

假设买房面积为 140 平，房屋单价为 11000 元/平米

$$ 140 * 11000 * 0.01 = 15400 $$

## 贷款买房

假设拿出 35w 来付首付，房屋总价为 150w，则至少需要贷款 115w。

**等额本金还款方式**

每月还款额 = (贷款本金 / 还款月数) + (本金 - 已归还本金累计额) × 每月利率

年利率为 2.85%，则月利率为：

$$ 0.0285 / 12 = 0.002375 $$

首月还款额（贷款 20 年）：

$$ (1150000 / 240) + 1150000 * 0.002375 = 7522.9166666667 \approx 7523 $$

首月还款额（贷款 30 年）：

$$ (1150000 / 360) + 1150000 * 0.002375 \approx 5925 $$

<div class="flex flex-col gap-2">
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">贷款本金</span>
    <input v-model="贷款本金" class="px-2 border" placeholder="贷款本金" />
  </label>
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">贷款年份</span>
    <input v-model="贷款年份" class="px-2 border" placeholder="贷款年份" />
  </label>
  <label>
    <span class="mx-2" style="display: inline-block; width: 180px">等额本金（首月）</span>
    <input v-model="等额本金" class="px-2 border" placeholder="等额本金" disabled />
  </label>
</div>

