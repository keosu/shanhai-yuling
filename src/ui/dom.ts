export const h = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (e instanceof HTMLButtonElement) e.type = 'button'; return e; };
/** 五行方印 */
export const seal = (el: number, ch: string, cls = '') => `<em class="el e${el} ${cls}">${ch}</em>`;
