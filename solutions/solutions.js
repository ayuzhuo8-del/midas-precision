(function(){
  // Load shared silent private telemetry pulse across all /solutions/ pages
  if (!document.querySelector('script[src*="iik-pulse.js"]')) {
    const ps = document.createElement('script');
    ps.src = '/assets/iik-pulse.js?v=20261215c';
    ps.defer = true;
    document.head.appendChild(ps);
  }
  const FORMSUBMIT_TOKEN = '26c63ee6065c0d53ed9a8b6587c6db0b';
  const STD_URL = 'https://formsubmit.co/' + FORMSUBMIT_TOKEN;
  const AJAX_URL = 'https://formsubmit.co/ajax/' + FORMSUBMIT_TOKEN;
  const MAX_BYTES = 8 * 1024 * 1024;

  document.querySelectorAll('.dropzone input[type="file"]').forEach(inp => {
    inp.addEventListener('change', () => {
      const box = inp.closest('.dropzone');
      const out = box && box.querySelector('.file-name');
      if (!out) return;
      if (!inp.files || !inp.files.length) { out.textContent = ''; return; }
      const names = Array.from(inp.files).map(f => f.name + ' (' + Math.max(1, Math.round(f.size/1024)) + ' KB)');
      out.textContent = 'Attached: ' + names.join(', ');
    });
  });

  document.querySelectorAll('form.js-sol-rfq').forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      const btn = form.querySelector('button[type="submit"]');
      const email = (form.querySelector('input[name="email"]')?.value || '').trim();
      const name = (form.querySelector('input[name="name"]')?.value || '').trim();
      if (!name || !email || !email.includes('@')) {
        if (status) { status.className = 'form-status err'; status.textContent = 'Please enter your name and valid work email.'; }
        return;
      }
      const shipEl = form.querySelector('[name="shipping_address"]');
      if (shipEl && !(shipEl.value || '').trim()) {
        if (status) { status.className = 'form-status err'; status.textContent = 'Please enter your company shipping address for sample dispatch.'; }
        return;
      }

      const fileInput = form.querySelector('input[type="file"]');
      const files = fileInput && fileInput.files ? Array.from(fileInput.files) : [];
      const totalBytes = files.reduce((s, f) => s + f.size, 0);
      const hasAttach = files.length > 0 && totalBytes <= MAX_BYTES;
      const solutionSlug = form.dataset.solution || document.title;

      const customTrackEvent = form.dataset.trackEvent || '';
      if (customTrackEvent && window.iikTrack) window.iikTrack(customTrackEvent);
      if (btn) { btn.disabled = true; btn.textContent = hasAttach ? 'Uploading drawing & sending…' : 'Sending request…'; }
      if (status) { status.className = 'form-status'; status.textContent = ''; }

      const fd = new FormData();
      fd.append('_subject', '[IIK × Midas SEO RFQ] ' + solutionSlug + ' — ' + name);
      fd.append('_template', 'table');
      fd.append('_captcha', 'false');
      fd.append('_replyto', email);
      fd.append('page_url', window.location.href);
      fd.append('solution_topic', solutionSlug);
      new FormData(form).forEach((v, k) => {
        if (k === 'drawing') return;
        fd.append(k, v);
      });
      if (hasAttach) {
        files.forEach(f => fd.append('attachment', f, f.name));
      } else if (files.length > 0) {
        fd.append('drawing_note', 'Files > 8 MB (' + files.map(f => f.name).join(', ') + ') — please request upload link.');
      }

      try {
        const res = await fetch(hasAttach ? STD_URL : AJAX_URL, {
          method: 'POST',
          headers: hasAttach ? undefined : { 'Accept': 'application/json' },
          body: fd
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        if (window.iikTrack) window.iikTrack('ev_rfq_ok');
        const waText = encodeURIComponent('Hi Aaronz, I just submitted an RFQ on ' + solutionSlug + ' (' + name + ').');
        if (status) {
          status.className = 'form-status ok';
          status.innerHTML = 'RFQ received by Aaronz (IIK × Midas). Expect your DFM review &amp; quote within 12 hours. <a href="https://wa.me/8613760460848?text=' + waText + '" target="_blank" rel="noopener" style="color:#4ade80;text-decoration:underline;margin-left:6px">Fast-track on WhatsApp →</a>';
        }
        form.reset();
        const fn = form.querySelector('.file-name');
        if (fn) fn.textContent = '';
      } catch (err) {
        // Fallback to AJAX text submission if multipart blocked
        try {
          const fb = new FormData();
          fd.forEach((v, k) => { if (k !== 'attachment') fb.append(k, v); });
          const res2 = await fetch(AJAX_URL, { method: 'POST', headers: { 'Accept': 'application/json' }, body: fb });
          if (res2.ok) {
            if (status) {
              status.className = 'form-status ok';
              status.textContent = 'RFQ details sent! Please also email CAD files to ayuzhuo8@iikunm.online if over 8 MB.';
            }
          } else {
            throw new Error('Fallback failed');
          }
        } catch (err2) {
          if (status) {
            status.className = 'form-status err';
            status.textContent = 'Network error. Please email your drawing directly to ayuzhuo8@iikunm.online or WhatsApp +86 137 6046 0848.';
          }
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = form.dataset.trackEvent === 'ev_sample_request'
            ? 'Request 316L Micro Sample Box →'
            : (form.dataset.trackEvent === 'ev_teardown_submit' ? 'Send Drawing for 48h Teardown Video →' : 'Request Free DFM & 12h Quote →');
        }
      }
    });
  });
})();
