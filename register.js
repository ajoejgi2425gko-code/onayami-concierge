if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', {updateViaCache: 'none'});
      await registration.update();
    } catch (error) {
      console.warn('オフライン機能の更新を確認できませんでした。', error);
    }
  });
}
