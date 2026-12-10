/* Reassemble immutable export parts as streaming Godot responses. */
(() => {
  const files = {"index.pck":{"size":387956120,"storedSize":387956120,"encoding":"identity","sha256":"5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13","type":"application/octet-stream","parts":[{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.000.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.001.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.002.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.003.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.004.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.005.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.006.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.007.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.008.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.009.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.010.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.011.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.012.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.013.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.014.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.015.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.016.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.017.bin","size":20971520},{"file":"game-assets/5c40ab1d46efbf9fa28969d9ae48ba7d76ff476e41a2dfdf28173dc852c62f13/index.pck.018.bin","size":10468760}]},"index.wasm":{"size":39514754,"storedSize":10153810,"encoding":"gzip","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","type":"application/wasm","parts":[{"file":"game-assets/fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0/index.wasm.000.bin","size":10153810}]}};
  const originalFetch = globalThis.fetch.bind(globalThis);
  const root = new URL('.', document.currentScript.src);
  globalThis.fetch = async function(input, options) {
    const request = new Request(input, options);
    const url = new URL(request.url);
    const name = url.pathname.slice(root.pathname.length);
    const item = url.origin === root.origin && url.pathname.startsWith(root.pathname) ? files[name] : null;
    if (!item || request.method !== 'GET') return originalFetch(input, options);
    const controller = new AbortController();
    if (request.signal.aborted) throw request.signal.reason;
    const abort = () => controller.abort(request.signal.reason);
    request.signal.addEventListener('abort', abort, { once: true });
    let index = 0;
    const cleanup = () => request.signal.removeEventListener('abort', abort);
    const stream = new ReadableStream({
      async pull(sink) {
        try {
          if (index === item.parts.length) { cleanup(); sink.close(); return; }
          const part = item.parts[index];
          let bytes;
          for (let attempt = 0; attempt < 3; attempt++) {
            try {
              const response = await originalFetch(new URL(part.file, root), { credentials: 'same-origin', signal: controller.signal, cache: attempt ? 'reload' : 'default' });
              if (!response.ok) throw new Error('HTTP ' + response.status);
              bytes = new Uint8Array(await response.arrayBuffer());
              if (bytes.length !== part.size) throw new Error('Incomplete game download');
              break;
            } catch (error) {
              if (controller.signal.aborted || attempt === 2) throw error;
            }
          }
          index++;
          sink.enqueue(bytes);
        } catch (error) { cleanup(); controller.abort(); sink.error(error); }
      },
      cancel(reason) { cleanup(); controller.abort(reason); }
    });
    const body = item.encoding === 'gzip' ? stream.pipeThrough(new DecompressionStream('gzip')) : stream;
    return new Response(body, { headers: { 'Content-Type': item.type, 'Content-Length': String(item.size) } });
  };
})();
