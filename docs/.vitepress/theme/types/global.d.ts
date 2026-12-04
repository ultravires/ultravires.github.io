// 扩展 Document 接口，添加 startViewTransition 的类型声明
interface Document {
  /**
   * 浏览器视图过渡 API，用于实现流畅的元素切换动画
   * @param callback 过渡过程中执行的回调（通常是修改 DOM/更新视图的逻辑）
   * @returns 过渡过程中包含的对象
   */
  startViewTransition?(callback: () => Promise<void> | void): {
    finished: Promise<void>;
    ready: Promise<void>;
    updateCallbackDone: Promise<void>;
    skip: () => void;
  };
}
