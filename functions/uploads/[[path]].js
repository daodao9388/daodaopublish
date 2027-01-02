// 提供通过后台上传、存放在 KV 中的图片；静态 public/uploads 下已存在的文件由 Pages 直接返回
const MIME = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif'
};

export async function onRequest(context) {
  const { params, env } = context;
  const name = Array.isArray(params.path) ? params.path.join('/') : String(params.path || '');
  if (!/^[a-z0-9-]+\.(png|jpg|jpeg|webp|gif)$/i.test(name)) {
    return new Response('Not found', { status: 404 });
  }
  if (!env.SG_DB) return new Response('Not found', { status: 404 });
  const b64 = await env.SG_DB.get('upload:' + name);
  if (!b64) return new Response('Not found', { status: 404 });
  const ext = name.split('.').pop().toLowerCase();
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
}
