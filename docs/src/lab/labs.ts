/**
 * 实验室列表数据：站点「实验室」页（/lab/）展示的独立小实验。
 * 新增实验时在数组顶部追加一条记录。
 */

export interface LabItem {
  /** 实验名称 */
  name: string;
  /** 一句话简介 */
  desc: string;
  /**
   * 入口地址。站内实验指向 public/lab/<slug>/ 下的静态构建产物目录，
   * 由查看器页面独立运行，点击后在新标签页打开。
   */
  link: string;
  /** 封面图（public 目录下的图片路径） */
  cover: string;
  /** 标签，展示在卡片标题右侧 */
  tags?: string[];
}

/** 是否为站外链接 */
export function isExternalLink(link: string): boolean {
  return /^(?:https?:)?\/\//i.test(link);
}

export const labs: LabItem[] = [
  {
    name: '三维户型模型',
    desc: '根据户型设计图与 720° 全景重建的绿城·桂语朝阳方案 S141304130 三维户型查看器，支持第一人称漫游、俯视图与自动旋转。',
    link: '/lab/c-home/',
    cover: '/lab/c-home/cover.jpg',
    tags: ['Three.js', '3D']
  }
];
