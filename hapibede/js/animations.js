/**
 * GSAP Intro, Desk Object Reveal, Hover Micro-Interactions & Gentle Music-Box Audio
 */

export function createAnimationsController() {
  const gsap = window.gsap;

  function playIntroEntrance() {
    if (!gsap) return;
    gsap.from('.intro-card', {
      y: 26,
      opacity: 0,
      duration: 1.0,
      ease: 'power3.out',
      clearProps: 'transform',
    });
  }

  function revealDeskSequence(camera) {
    const intro = document.getElementById('intro-screen');
    const viewport = document.getElementById('desk-viewport');
    const hud = document.getElementById('desk-hud');
    const hint = document.getElementById('desk-hint');
    const shadowLayer = document.getElementById('layer-bayangan');

    const deskObjects = [
      '#obj-keyboard',
      '#obj-kopi',
      '#obj-roti',
      '#obj-plant-tl',
      '#obj-plant-br',
      '#obj-pulpen',
      '#obj-kertas',
      '#obj-buku',
    ];

    if (!gsap) {
      if (intro) intro.classList.add('is-hidden');
      if (hud) hud.classList.add('is-visible');
      if (hint) hint.classList.add('is-visible');
      return Promise.resolve();
    }

    gsap.set(deskObjects, { opacity: 0, scale: 0.94 });

    return new Promise((resolve) => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (intro) {
            intro.classList.add('is-hidden');
            intro.setAttribute('aria-hidden', 'true');
          }
          if (viewport) viewport.setAttribute('aria-hidden', 'false');
          if (hud) {
            hud.classList.add('is-visible');
            hud.setAttribute('aria-hidden', 'false');
          }
          if (hint) {
            hint.classList.add('is-visible');
            hint.setAttribute('aria-hidden', 'false');
          }
          if (shadowLayer) shadowLayer.classList.add('is-ambient');
          resolve();
        },
      });

      tl.to(intro, {
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
      })
        .add(() => {
          camera.zoomToDesk(1.35);
        }, '-=0.45')
        .to(
          deskObjects,
          {
            opacity: 1,
            scale: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: 'expo.out',
            clearProps: 'scale',
          },
          '-=0.3'
        );
    });
  }

  function setupPrimaryObjectHovers(state) {
    if (!gsap) return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const pairs = [
      { id: 'obj-kertas', baseRotate: -6.5 },
      { id: 'obj-buku', baseRotate: 13.5 },
    ];

    for (const item of pairs) {
      const el = document.getElementById(item.id);
      if (!el) continue;

      el.addEventListener('pointerenter', () => {
        if (!state.deskReady || state.activeModal !== null || state.isTransitioning) return;
        gsap.to(el, {
          scale: 1.032,
          rotation: item.baseRotate + (item.id === 'obj-kertas' ? 1.1 : -1.1),
          duration: 0.28,
          ease: 'power2.out',
        });
      });

      el.addEventListener('pointerleave', () => {
        gsap.to(el, {
          scale: 1,
          rotation: item.baseRotate,
          duration: 0.32,
          ease: 'power2.out',
        });
      });
    }
  }

  return {
    playIntroEntrance,
    revealDeskSequence,
    setupPrimaryObjectHovers,
  };
}

/**
 * Gentle Web Audio API Music-Box Chime (No external audio files required)
 */
/**
 * Ambient Background Music from Local Assets
 */
/**
 * Ambient Background Music from Local Assets
 */
export function createAmbientChime(onStateChange) {
  const audio = new Audio('./musik.mp3');

  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.35;

  let userMuted = false;

  const notify = () => {
    if (typeof onStateChange === 'function') {
      onStateChange(!audio.paused);
    }
  };

  audio.addEventListener('play', notify);
  audio.addEventListener('playing', notify);
  audio.addEventListener('pause', notify);
  audio.addEventListener('ended', notify);

  async function start() {
    if (userMuted) return false;
    if (!audio.paused) {
      notify();
      return true;
    }

    try {
      await audio.play();
      notify();
      return true;
    } catch (error) {
      console.warn('Audio gagal diputar:', error);
      notify();
      return false;
    }
  }

  function stop() {
    audio.pause();
    notify();
  }

  async function toggle() {
    if (!audio.paused) {
      userMuted = true;
      stop();
      return false;
    }

    userMuted = false;
    return start();
  }

  // Coba putar otomatis saat website dibuka; jika diblokir browser, akan diputar saat tombol masuk diklik
  start();

  return {
    start,
    toggle,
    stop,
    isPlaying: () => !audio.paused,
    isUserMuted: () => userMuted,
  };
}

  // Musik otomatis aktif saat website dibuka
  start();

  return { toggle, stop };
}
