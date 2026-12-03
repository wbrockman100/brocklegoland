import { notFound, str, setTitle } from '../ui.js?v=1796309423';
export function render(root) { setTitle('Not found'); root.innerHTML = str(notFound()); }
