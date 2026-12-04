---
title: 在线编辑器与文档转换方案对比
date: 2025-11-13
categories:
  - 前端领域
tags:
  - 编辑器
  - 富文本
  - PDF
banner:
  style: image
  wave: false
---

在线编辑器与文档格式转换工具的选型对比。

---

## 编辑器

| 名称                                                  | 星标数                                                       | 开源协议                                                     | issues                                                       |
| ----------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| [Quill](https://github.com/slab/quill)                | ![GitHub Repo stars](https://img.shields.io/github/stars/slab/quill.svg?style=social) | [![License](https://img.shields.io/github/license/quilljs/quill?color=blue)](https://github.com/slab/quill?tab=BSD-3-Clause-1-ov-file#readme) | [![GitHub open issues](https://img.shields.io/github/issues/slab/quill?color=orange)](https://github.com/slab/quill/issues) |
| [Tiptap](https://github.com/ueberdosis/tiptap)        | ![GitHub Repo stars](https://img.shields.io/github/stars/ueberdosis/tiptap?style=social) | [![License](https://img.shields.io/github/license/ueberdosis/tiptap?color=green)](https://github.com/ueberdosis/tiptap?tab=MIT-1-ov-file#readme) | [![GitHub open issues](https://img.shields.io/github/issues/ueberdosis/tiptap?color=orange)](https://github.com/ueberdosis/tiptap/issues) |
| [slate](https://github.com/ianstormtaylor/slate)      | ![GitHub Repo stars](https://img.shields.io/github/stars/ianstormtaylor/slate?style=social) | [![License](https://img.shields.io/github/license/ianstormtaylor/slate?color=green)](https://github.com/ianstormtaylor/slate?tab=MIT-1-ov-file#readme) | [![GitHub open issues](https://img.shields.io/github/issues/ianstormtaylor/slate?color=orange)](https://github.com/ianstormtaylor/slate/issues) |
| [AiEditor](https://github.com/aieditor-team/AiEditor) | ![GitHub Repo stars](https://img.shields.io/github/stars/aieditor-team/AiEditor?style=social) | [![License](https://img.shields.io/github/license/aieditor-team/AiEditor?color=green)](https://github.com/aieditor-team/AiEditor?tab=LGPL-2.1-1-ov-file#readme) | [![GitHub open issues](https://img.shields.io/github/issues/aieditor-team/AiEditor?color=orange)](https://github.com/aieditor-team/AiEditor/issues) |

下载量比较：[@tiptap/core,quill,slate](https://npm-compare.com/zh-CN/@tiptap/core,quill,slate/#timeRange=ONE_YEAR)

## 转 PDF

| 名称                                                    | 星标数                                                       | 开源协议                                                     | issues                                                       | 周下载量                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| [pandoc](https://github.com/jgm/pandoc)                 | ![GitHub Repo stars](https://img.shields.io/github/stars/jgm/pandoc.svg?style=social) | ![License](https://img.shields.io/github/license/jgm/pandoc?color=green) | [![GitHub open issues](https://img.shields.io/github/issues/jgm/pandoc?color=orange)](https://github.com/jgm/pandoc/issues) | -                                                            |
| [jsPDF](https://github.com/parallax/jsPDF)              | ![GitHub Repo stars](https://img.shields.io/github/stars/parallax/jsPDF.svg?style=social) | ![License](https://img.shields.io/github/license/parallax/jsPDF?color=green) | [![GitHub open issues](https://img.shields.io/github/issues/parallax/jsPDF?color=orange)](https://github.com/parallax/jsPDF/issues) | [![Usage Trend of jspdf](https://img.shields.io/npm/dw/jspdf)](https://www.npmjs.com/package/jspdf) |
| [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) | ![GitHub Repo stars](https://img.shields.io/github/stars/eKoopmans/html2pdf.svg?style=social) | ![License](https://img.shields.io/github/license/eKoopmans/html2pdf?color=green) | [![GitHub open issues](https://img.shields.io/github/issues/eKoopmans/html2pdf.js?color=orange)](https://github.com/eKoopmans/html2pdf.js/issues) | [![Usage Trend of html2pdf](https://img.shields.io/npm/dw/html2pdf)](https://www.npmjs.com/package/html2pdf.js) |

下载量比较：[html2pdf.js,jsPDF,pandoc](https://npm-compare.com/zh-CN/html2pdf.js,jspdf/#timeRange=ONE_YEAR)

## 转 Word

| 名称                                     | 星标数                                                       | 开源协议                                                     | issues                                                       |
| ---------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| [pandoc](https://github.com/jgm/pandoc)  | ![GitHub Repo stars](https://img.shields.io/github/stars/jgm/pandoc.svg?style=social) | ![License](https://img.shields.io/github/license/jgm/pandoc?color=green) | [![GitHub open issues](https://img.shields.io/github/issues/jgm/pandoc?color=orange)](https://github.com/jgm/pandoc/issues) |
| [docx](https://github.com/dolanmiu/docx) | ![GitHub Repo stars](https://img.shields.io/github/stars/dolanmiu/docx.svg?style=social) | ![License](https://img.shields.io/github/license/dolanmiu/docx?color=green) | [![GitHub open issues](https://img.shields.io/github/issues/dolanmiu/docx?color=orange)](https://github.com/dolanmiu/docx/issues) |

## 选型建议

- 需要开箱即用、生态成熟：选 Quill，文档与插件最多，适合常规富文本场景。
- 需要深度定制、基于 Vue/React 构建：选 Tiptap，扩展机制清晰，但工具栏与样式需要自行拼装。
- 需要完全掌控数据模型、做协作编辑：选 Slate，灵活度最高，学习成本也最高。
- 需要内置 AI 能力、中文文档友好：可以试试 AiEditor。

> 表格中的星标、协议与 issue 数据来自 GitHub 徽章，会随时间变化，选型前建议再核对一次。