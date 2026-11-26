import { toPng } from 'html-to-image';

const EXPORT_BACKGROUND = '#17130e';

export async function exportNodeAsPng(node: HTMLElement, name: string): Promise<void> {
  const dataUrl = await toPng(node, {
    backgroundColor: EXPORT_BACKGROUND,
    pixelRatio: 2,
    cacheBust: true,
  });
  const link = document.createElement('a');
  link.download = `${name}.png`;
  link.href = dataUrl;
  link.click();
}
