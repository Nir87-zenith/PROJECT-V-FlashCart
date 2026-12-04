document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('progress-bar');
  const text = document.getElementById('percent');

  if (!loader || !bar || !text) {
    console.error('Loader: check that the ids loader, progress-bar, and percent exist.');
    return;
  }
  const minimumLoadingTime = 4000;
  const loadingStartedAt = Date.now();
  let finished = false;
  let hideScheduled = false;

  // Update the bar and the percentage text
  function setProgress(percent) {
    bar.style.width = percent + '%';
    text.textContent = Math.round(percent);
  }

  // Hide the loader and finish
  function hideLoader() {
    if (finished || hideScheduled) return;
    hideScheduled = true;

    const remainingTime = Math.max(0, minimumLoadingTime - (Date.now() - loadingStartedAt));
    setTimeout(() => {
      finished = true;
      setProgress(100);
      setTimeout(() => loader.classList.add('hidden'), 300);
    }, remainingTime);
  }

  // Track real progress: each image counts once it has loaded or failed
  const images = Array.from(document.images);
  const totalImages = images.length;
  let loadedCount = 0;

  function imageDone() {
    loadedCount++;
    // Images fill the first 90%. The page load event fills the last 10%.
    setProgress((loadedCount / totalImages) * 90);
  }

  setProgress(5);// Start with a small progress to show that loading has started
  if (totalImages === 0) {
    setProgress(90); // No images, so we can jump to 90% immediately
  }

  images.forEach(img => {
    if (img.complete) {
      imageDone();
    } else {
      img.addEventListener('load', imageDone);
      img.addEventListener('error', imageDone);
    }
  });

  // Hide only when the whole page is fully loaded
  window.addEventListener('load', hideLoader);

  // Safety timeout: hide after 10 seconds even if something never finishes
  setTimeout(hideLoader, 4000);
});
