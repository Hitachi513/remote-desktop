/* =========================================================
   遠端桌面・官方網站互動
   - 頂部列捲動狀態與導覽高亮
   - 捲動進場動畫（IntersectionObserver，失敗時自動退場）
   - 使用教學：macOS／Windows 分頁（滑鼠、鍵盤左右鍵、Home/End）
   - 自動偵測作業系統：標記下載卡片、切到對應教學分頁
   - 複製按鈕（含舊瀏覽器退路）
   - 常見問題手風琴
   - 下載提示
   ========================================================= */
(() => {
  'use strict';

  const $  = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 提示條 ---------- */
  let toastEl = null;
  let toastTimer = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'site-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(() => toastEl.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------- 頂部列捲動狀態 ---------- */
  const header = $('#top');
  const onScroll = () => { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 捲動進場 ---------- */
  const reveals = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const revealIO = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        revealIO.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });
    reveals.forEach((el) => revealIO.observe(el));

    // 保險：若觀察器沒觸發（極端版面），3.5 秒後把已進入視窗的元素直接顯示
    setTimeout(() => {
      for (const el of reveals) {
        if (el.classList.contains('in')) continue;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add('in');
          revealIO.unobserve(el);
        }
      }
    }, 3500);
  }

  /* ---------- 使用教學分頁 ---------- */
  const tabs = $$('.guide-tab');
  let userPickedTab = false;

  function selectTab(name, focus) {
    tabs.forEach((tab) => {
      const on = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (!panel) return;
      panel.hidden = !on;
      panel.classList.toggle('is-active', on);
      if (on) {
        // 新顯示的面板：把其中已進入視窗的 reveal 立刻顯示，避免空白
        $$('.reveal', panel).forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
        });
      }
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      userPickedTab = true;
      selectTab(tab.dataset.tab, false);
    });
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next < 0) return;
      e.preventDefault();
      userPickedTab = true;
      selectTab(tabs[next].dataset.tab, true);
    });
  });

  /* ---------- 自動偵測作業系統 ---------- */
  function detectOS() {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod|Android/i.test(ua)) return ''; // 手機、平板不標記電腦版
    const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (/mac/i.test(plat) || /Macintosh|Mac OS X/i.test(ua)) return 'mac';
    if (/win/i.test(plat) || /Windows/i.test(ua)) return 'win';
    return '';
  }
  const os = detectOS();
  if (os) {
    // 下載區與專用卸載區都有 .os-card，全部標記並顯示徽章
    $$('.os-card[data-os="' + os + '"]').forEach((card) => {
      card.classList.add('detected');
      const badge = card.querySelector('.os-badge');
      if (badge) badge.hidden = false;
    });
    if (!userPickedTab) selectTab(os, false);
  }

  /* ---------- 複製按鈕 ---------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* 改用舊方法 */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  $$('[data-copy-text]').forEach((btn) => {
    let timer = 0;
    const orig = () => btn.dataset.origLabel || (btn.dataset.origLabel = btn.textContent);
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.getAttribute('data-copy-text') || '');
      clearTimeout(timer);
      btn.textContent = ok ? '已複製 ✓' : '請手動選取';
      btn.classList.toggle('copied', ok);
      toast(ok ? '已複製到剪貼簿' : '這個瀏覽器不允許自動複製，請手動反白選取');
      timer = setTimeout(() => {
        btn.textContent = orig();
        btn.classList.remove('copied');
      }, 1800);
    });
  });

  /* ---------- 常見問題：一次只開一項 ---------- */
  const faqs = $$('.faq-item');
  faqs.forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      faqs.forEach((other) => { if (other !== d && other.open) other.open = false; });
    });
  });

  /* ---------- 導覽高亮 ---------- */
  const navLinks = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    const byId = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        navLinks.forEach((a) => a.classList.toggle('active', a === byId.get(e.target.id)));
      }
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    byId.forEach((_, id) => {
      const sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
    // 回到最上方時清除高亮
    window.addEventListener('scroll', () => {
      if (window.scrollY < 120) navLinks.forEach((a) => a.classList.remove('active'));
    }, { passive: true });
  }

  /* ---------- 下載提示（所有 download 連結） ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if (!a) return;
    toast('已開始下載 ' + (a.getAttribute('download') || '檔案'));
  });
})();
