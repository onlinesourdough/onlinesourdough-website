import { useEffect as useStudioEffect, useRef as useStudioRef } from "react";
export function Studio() {
  const ref = useStudioRef<HTMLCanvasElement>(null);
  useStudioEffect(() => {
    let active = true,
      stop: undefined | (() => void);
    import("./hearth.mjs").then(({ mountStudio }) => {
      if (active && ref.current) stop = mountStudio(ref.current);
    });
    return () => {
      active = false;
      stop?.();
    };
  }, []);
  return <canvas className="studio-view" aria-hidden="true" ref={ref} />;
}
