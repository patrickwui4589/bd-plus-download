// Public Firebase Web configuration. No administrator credentials are used.
const firebaseConfig = {
  apiKey: 'AIzaSyALCZOxldcipoWD2o7ETR1a3_6KTkE_-qU',
  appId: '1:426755322189:web:9c80863897ad38a7e78704',
  projectId: 'bd-plus-4d55f',
  messagingSenderId: '426755322189',
};
const button = document.querySelector('#download');
const status = document.querySelector('#status');
const version = document.querySelector('#version');
const retry = document.querySelector('#retry');
const sdk = 'https://www.gstatic.com/firebasejs/11.10.0';

function apkUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname !== 'github.com' ||
        url.username || url.password || url.port ||
        !/^\/[^/]+\/[^/]+\/releases\/(download\/[^/]+\/[^/]+\.apk|latest\/download\/[^/]+\.apk)$/i.test(url.pathname)) return null;
    return url.href;
  } catch { return null; }
}

async function load() {
  retry.hidden = true;
  button.removeAttribute('href');
  button.setAttribute('aria-disabled', 'true');
  status.textContent = 'Recherche de la dernière version…';
  try {
    const [{initializeApp}, {getRemoteConfig, fetchAndActivate, getValue}] = await Promise.all([
      import(sdk + '/firebase-app.js'),
      import(sdk + '/firebase-remote-config.js'),
    ]);
    const app = initializeApp(firebaseConfig);
    const config = getRemoteConfig(app);
    config.settings.minimumFetchIntervalMillis = 60000;
    config.settings.fetchTimeoutMillis = 15000;
    // Keep the initialized app when retrying.
    await fetchAndActivate(config);
    const release = JSON.parse(getValue(config, 'bdplus_android_release').asString() || '{}');
    const url = apkUrl(release.downloadUrl);
    if (!url || !release.latestBuild || !release.version) {
      status.textContent = 'Aucune version Android n’est disponible pour le moment.';
      retry.hidden = false;
      return;
    }
    if (release.maintenance === true) {
      status.textContent = 'Téléchargement temporairement indisponible pour maintenance.';
      retry.hidden = false;
      return;
    }
    button.href = url;
    button.removeAttribute('aria-disabled');
    version.textContent = 'Android · v' + String(release.version);
    status.textContent = 'Le téléchargement démarre depuis GitHub Releases.';
  } catch {
    status.textContent = 'Impossible de récupérer la version actuelle. Vérifiez votre connexion et réessayez.';
    retry.hidden = false;
  }
}
retry.addEventListener('click', load);
load();
