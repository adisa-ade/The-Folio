import type { Router } from 'vue-router'

/**
 * Registers global navigation guards on the router instance.
 * - beforeEach: sets a loading flag (can be consumed via a global store or event)
 * - afterEach: updates document.title from route meta
 *
 * Usage: call `registerGuards(router)` once in main.ts after creating the router.
 */
export function registerGuards(router: Router): void {
  // Track in-flight navigations to power NProgress-style bars
  let pendingCount = 0

  router.beforeEach((_to, _from, next) => {
    pendingCount++
    // Dispatch a custom event so any component (e.g. NavProgressBar) can react
    window.dispatchEvent(new CustomEvent('router:navigation-start'))
    next()
  })

  router.afterEach((to) => {
    pendingCount = Math.max(0, pendingCount - 1)

    // Update page title from route meta
    const title = to.meta?.title as string | undefined
    document.title = title ?? 'The Folio'

    if (pendingCount === 0) {
      window.dispatchEvent(new CustomEvent('router:navigation-end'))
    }
  })

  router.onError((err) => {
    pendingCount = 0
    window.dispatchEvent(new CustomEvent('router:navigation-end'))
    console.error('[Router] Navigation error:', err)
  })
}
