import { notFound, str, setTitle } from '../ui.js?v=1796818393';
export function render(root) { setTitle('Not found'); root.innerHTML = str(notFound()); }
