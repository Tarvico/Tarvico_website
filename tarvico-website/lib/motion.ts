// Inline, before first paint: lets entrances start hidden without a flash.
// If the runtime never arrives, a CSS failsafe reveals everything after 2.5s,
// and with JavaScript disabled this never runs, so nothing is ever hidden.
export const motionBootstrap = `if('IntersectionObserver' in window)document.documentElement.classList.add('js-motion');`
