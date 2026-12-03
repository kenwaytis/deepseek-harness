import { LINUX_CAPTION_HEIGHT } from './caption-layout.ts'

/** Mount a draggable caption outside the application root; Electron owns its window controls. */
export function installLinuxCaption(): { update(): void; dispose(): void } {
  const style = document.createElement('style')
  style.textContent = `
    html:not([data-fullscreen]) body {
      --dsh-frame-chrome-top: env(titlebar-area-height, ${LINUX_CAPTION_HEIGHT}px);
      --dsh-frame-overlay-top: calc(var(--dsh-frame-chrome-top) + 12px);
      box-sizing: border-box; padding-top: var(--dsh-frame-chrome-top);
    }
    [data-linux-caption] {
      position: fixed; inset: 0 0 auto; z-index: 2147483647;
      box-sizing: border-box; height: var(--dsh-frame-chrome-top);
      line-height: var(--dsh-frame-chrome-top); text-align: center;
      padding-inline: max(env(titlebar-area-x, 0px), calc(100% - env(titlebar-area-x, 0px) - env(titlebar-area-width, 100%)));
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      background: var(--dsw-specific-sidebar-fill, Canvas); color: var(--dsw-alias-label-primary, CanvasText);
      font-size: 14px; font-weight: 500; user-select: none; app-region: drag;
    }
    html[data-fullscreen] [data-linux-caption] { display: none; }
  `
  const caption = document.createElement('div')
  caption.dataset.linuxCaption = ''
  document.head.append(style)
  document.body.prepend(caption)
  return {
    update: () => { caption.textContent = document.title },
    dispose: () => { caption.remove(); style.remove() },
  }
}
