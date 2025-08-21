/**
 * 防抖函数：事件触发后延迟执行，连续触发时重置延迟
 * @param func 目标函数
 * @param wait 延迟时间（毫秒）
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
    const context = this;
    const later = () => {
      timeoutId = null;
      func.apply(context, args);
    };

    // 清除已有定时器避免重复执行
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(later, wait);
  };
}


/**
 * 节流函数：在固定间隔内最多执行一次
 * @param func 目标函数
 * @param limit 时间间隔（毫秒）
 * @param options 配置选项
 */


export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number,
  options: { leading?: boolean; trailing?: boolean } = { leading: true, trailing: true }
): (...args: Parameters<T>) => void {
  let lastCallTime: number | null = null;
  let lastArgs: Parameters<T> | null = null;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const execute = (context: ThisParameterType<T>, args: Parameters<T>) => {
    func.apply(context, args);
    lastCallTime = Date.now();
    timeoutId = null;
  };

  return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
    const context = this;
    const now = Date.now();

    // 首次调用处理（leading 模式）
    if (lastCallTime === null) {
      if (options.leading !== false) {
        execute(context, args);
      }
      lastCallTime = now;
      return;
    }

    // 保存参数用于 trailing 执行
    lastArgs = args;

    // 清除已有定时器避免重复
    if (timeoutId !== null) {
      return;
    }

    const remaining = limit - (now - lastCallTime);

    // 到达间隔时间立即执行
    if (remaining <= 0) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      execute(context, lastArgs);
      lastArgs = null;
    }
    // 未到间隔时间且开启 trailing 模式
    else if (options.trailing !== false) {
      timeoutId = setTimeout(() => {
        execute(context, lastArgs!);
        lastArgs = null;
      }, remaining);
    }
  };
}


