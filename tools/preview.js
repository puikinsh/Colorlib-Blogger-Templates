// Static previews only. Native Blogger handles its own search and navigation.
(function () {
  var bar = document.querySelector('.preview-bar');
  if (!bar) return;
  if (window.self !== window.top) {
    bar.hidden = true;
  } else {
    var dismiss = bar.querySelector('[data-dismiss]');
    dismiss.hidden = false;
    dismiss.onclick = function () {
      bar.hidden = true;
      document.getElementById('main-content').focus();
    };
    var phone = bar.querySelector('.preview-phone');
    var dialog = document.querySelector('.preview-device');
    if (dialog.showModal) {
      phone.hidden = false;
      phone.onclick = function () {
        var frame = document.createElement('iframe');
        frame.title = 'Mobile layout';
        var mobile = new URL(location.href);
        mobile.searchParams.set('view', 'mobile');
        frame.src = mobile.href;
        dialog.appendChild(frame);
        dialog.showModal();
      };
      dialog.onclose = function () {
        dialog.querySelector('iframe').remove();
        phone.focus();
      };
    }
  }

  var status = document.querySelector('[data-results]');
  if (!status) return;
  var query = (new URLSearchParams(location.search).get('q') || '').trim();
  document.getElementById('cl-search').value = query;
  var terms = query.toLowerCase().split(/\s+/);
  var count = 0;
  document.querySelectorAll('#post-feed .cl-card').forEach(function (card) {
    var text = ['.cl-kicker','h3','.cl-card-copy > p:not(.cl-kicker)']
      .map(function (selector) { return card.querySelector(selector).textContent; })
      .join(' ').toLowerCase();
    card.hidden = !terms.every(function (term) { return text.includes(term); });
    if (!card.hidden) count++;
  });
  document.getElementById('post-feed').hidden = !count;
  status.textContent = query
    ? (count ? count + (count === 1 ? ' story' : ' stories') : 'No stories') + ' matching “' + query + '”'
    : 'All ' + count + ' stories';
})();
