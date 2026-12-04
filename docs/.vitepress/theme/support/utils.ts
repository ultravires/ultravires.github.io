import { ref } from 'vue';

const HASH_RE = /#.*$/;
const EXT_RE = /(index)?\.(md|html)$/;

const inBrowser = typeof window !== 'undefined';

const hashRef = ref(inBrowser ? location.hash : '');

/** 节流 + 防抖：立即执行一次，delay 内的重复调用合并为最后一次 */
export function throttleAndDebounce(fn: () => void, delay: number): () => void {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let called = false;
  return () => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    if (!called) {
      fn();
      called = true;
      setTimeout(() => {
        called = false;
      }, delay);
    } else {
      timeoutId = setTimeout(fn, delay);
    }
  };
}

/**
 * 判断当前路径是否匹配导航项。
 *
 * @param currentPath 当前页面路径（相对 srcDir）
 * @param matchPath 导航项配置的 link 或 activeMatch
 * @param asRegex matchPath 是否按正则处理
 */
export function isActive(
  currentPath: string,
  matchPath: string | undefined,
  asRegex = false
): boolean {
  if (matchPath === undefined) {
    return false;
  }
  currentPath = normalize(`/${currentPath}`);
  if (asRegex) {
    return new RegExp(matchPath).test(currentPath);
  }
  if (normalize(matchPath) !== currentPath) {
    return false;
  }
  const hashMatch = matchPath.match(HASH_RE);
  if (hashMatch) {
    return hashRef.value === hashMatch[0];
  }
  return true;
}

function normalize(path: string): string {
  return decodeURI(path).replace(HASH_RE, '').replace(EXT_RE, '');
}

export interface FormattedDate {
  time: number;
  string: string;
}

/** 解析 frontmatter 中的日期，非法值返回 null */
export function formatDate(raw: unknown): FormattedDate | null {
  // 统一转为字符串：去除首尾空白，将 / 替换为 -（兼容非标准日期格式）
  const normalized = String(raw ?? '')
    .trim()
    .replace(/\//g, '-');
  const date = new Date(normalized);
  if (isNaN(date.getTime())) {
    return null;
  }
  return {
    time: +date,
    string: `${date.getFullYear()}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
  };
}
