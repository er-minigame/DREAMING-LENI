function main() {
  if (!window.createUnityInstance || !window.unityConfig) {
    throw new Error('No Unity Loader Script Loaded');
  }

  const body = document.body;
  const canvas = document.querySelector('#unity-canvas');
  const backgroundImage = document.querySelector('#background-image');
  const loadingBar = document.querySelector('#unity-loading-bar');
  const loadingBarEmpty = document.querySelector('#unity-progress-bar-empty');
  const loadingBarFull = document.querySelector('#unity-progress-bar-full');
  const width = 607;
  const height = 1080;

  function scaleLoadingBar() {
    const scale = Math.min(body.clientWidth / width, body.clientHeight / height);
    loadingBarEmpty.style.transform = `scale(${Math.min(1, scale)})`;
  }

  backgroundImage.style.display = 'block';
  loadingBar.style.display = 'block';
  const loadingBarObserver = new ResizeObserver(scaleLoadingBar);
  loadingBarObserver.observe(body);
  scaleLoadingBar();

  function onProgress(progress) {
    const gradient = `linear-gradient(to right, white 0%, ${100 * progress}%, transparent ${100 * progress}%)`;
    loadingBarFull.style.maskImage = gradient;
    loadingBarFull.style.webkitMaskImage = gradient;
  }

  window.createUnityInstance(canvas, unityConfig, onProgress).then(function () {
    backgroundImage.style.display = 'none';
    loadingBar.style.display = 'none';
    loadingBarObserver.disconnect();
  }).catch(function (error) {
    alert(error);
  });
}

window.addEventListener('load', main, { once: true });
