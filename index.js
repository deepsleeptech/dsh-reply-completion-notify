/** Host-side configuration for the reply-completion notification settings page. */
import { createRequire } from 'node:module'
import path from 'node:path'

// The bundle lives outside DSH's install directory, so resolve this DSH-provided
// schema package from the running installation instead of the bundle location.
const requireFromDsh = createRequire(
  process.env.DSH_INSTALL_DIR
    ? path.join(process.env.DSH_INSTALL_DIR, 'package.json')
    : process.argv[1],
)
const z = requireFromDsh('@deepseek-ai/schemastery')

/** Volatile preferences exposed to the Client settings page. */
export const Config = z.object({
  enabled: z.boolean().default(true).volatile(),
  notifyOnCovered: z.boolean().default(true).volatile(),
  notifyOnMinimized: z.boolean().default(true).volatile(),
  notifyOnTray: z.boolean().default(true).volatile(),
  notifyOnFailure: z.boolean().default(true).volatile(),
  // Legacy mute switch from before soundMode existed; still readable for migration.
  silent: z.boolean().default(true).volatile(),
  soundMode: z.union(['silent', 'system', 'custom', 'preset:manbo']).default('silent').volatile(),
  showSessionName: z.boolean().default(true).volatile(),
  showSummary: z.boolean().default(true).volatile(),
  minDurationSec: z.number().default(0).volatile(),
  titlePrefix: z.string().default('').volatile(),
  durationMode: z.union(['seconds', 'forever']).default('seconds').volatile(),
  durationSec: z.number().default(5).volatile(),
})

/**
 * This bundle ships its own settings page, so disable the generic auto-generated
 * form for this entry while Settings is available.
 * @param {import('@deepseek-ai/cordis').Context} ctx host plugin context
 */
export function apply(ctx) {
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })
}
