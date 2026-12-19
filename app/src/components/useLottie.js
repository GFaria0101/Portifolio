import {useEffect} from 'react';

// Load lottie-web on demand so it stays out of the initial bundle.
export default function useLottie(container, path, options) {
  useEffect(() => {
    let animation;
    let cancelled = false;
    import('lottie-web').then(({default: lottie}) => {
      if (cancelled || !container.current) return;
      animation = lottie.loadAnimation({
        container: container.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path,
        ...options,
      });
    });
    return () => {
      cancelled = true;
      animation?.destroy();
    };
  }, [container, path]);
}
