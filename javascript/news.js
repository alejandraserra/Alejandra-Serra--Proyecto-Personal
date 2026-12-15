(() => {
  const dialog = document.querySelector('#login-dialog');
  document.querySelector('#login-close')?.addEventListener('click', () => dialog.close());
  if (window.UnloopSpotify?.isConnected()) {
    const account = document.querySelector('#account-panel');
    if (account) account.hidden = false;
  }
})();
