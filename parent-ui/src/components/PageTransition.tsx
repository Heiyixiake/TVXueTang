import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * 页面切换过渡：切走时旧页面先淡出，随后新页面淡入上移。
 * 不改变页面内部状态，只包一层动画容器。
 */
export default function PageTransition({ pageKey, children }: { pageKey: string; children: ReactNode }) {
  const [renderKey, setRenderKey] = useState(pageKey);
  const lastChildren = useRef<ReactNode>(children);
  if (pageKey === renderKey) lastChildren.current = children;
  const leaving = pageKey !== renderKey;

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setRenderKey(pageKey), 150);
    return () => window.clearTimeout(timer);
  }, [leaving, pageKey]);

  return (
    <div key={renderKey} className={`page-stage ${leaving ? 'is-leaving' : 'is-entering'}`}>
      {leaving ? lastChildren.current : children}
    </div>
  );
}
