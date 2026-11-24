(function () {
  const controls = 'button, a, [role="button"], [role="link"]';
  const appLabels = new Set([
    'use the app', 'use app', 'open the app', 'open app', 'open in app',
    'open in instagram', 'open instagram', 'get the app', 'get app', 'switch to the app',
    "utiliser l'application", "ouvrir l'application", "télécharger l'application",
  ]);
  const navigation = [
    'nav', '[role="navigation"]', 'a[href="/"]', 'a[href="/explore/"]',
    'a[href="/reels/"]', 'a[href="/direct/inbox/"]',
  ].join(', ');
  const pageContent = 'main, [role="main"], article, [role="article"]';

  function opensInstagramApp(control: Element): boolean {
    const href = control.getAttribute('href') ?? '';
    if (/^instagram:\/\//i.test(href) || /^intent:.*;package=com\.instagram\.android;/i.test(href)) return true;
    if (/^https:\/\/applink\.instagram\.com\//i.test(href)) return true;
    if (/^https:\/\/apps\.apple\.com\/.*\/id389801252(?:[/?#]|$)/i.test(href)) return true;
    if (/^https:\/\/play\.google\.com\/store\/apps\/details\?(?:[^#]*&)?id=com\.instagram\.android(?:[&#]|$)/i.test(href)) return true;
    return [control.getAttribute('aria-label'), control.textContent].some(label =>
      label && appLabels.has(label.trim().toLowerCase().replace(/\s+/g, ' ').replaceAll('’', "'")),
    );
  }

  function hidePrompt(control: Element): void {
    if (!opensInstagramApp(control)) return;
    const dialog = control.closest<HTMLElement>('dialog, [role="dialog"]');
    if (dialog && !dialog.querySelector(`${navigation}, ${pageContent}, form`)) {
      dialog.style.setProperty('display', 'none', 'important');
      return;
    }

    // Hide a bottom prompt's wrapper without hiding the buttons in a shared tab bar.
    let prompt = control as HTMLElement;
    for (let element: HTMLElement | null = prompt; element && element !== document.body; element = element.parentElement) {
      if (element.matches(pageContent) || element.querySelector(pageContent)) break;
      if (!element.matches(navigation) && !element.querySelector(navigation)) prompt = element;
      const style = getComputedStyle(element);
      if (style.position !== 'fixed' && style.position !== 'sticky') continue;
      const { top, bottom } = element.getBoundingClientRect();
      if (top >= window.innerHeight / 2 && bottom >= window.innerHeight - 120) {
        prompt.style.setProperty('display', 'none', 'important');
        return;
      }
    }
  }

  function scan(element: Element): void {
    const control = element.closest(controls);
    if (control) hidePrompt(control);
    element.querySelectorAll(controls).forEach(hidePrompt);
  }

  scan(document.documentElement);
  new MutationObserver(records => {
    for (const record of records) {
      const element = record.target instanceof Element ? record.target : record.target.parentElement;
      if (record.type === 'attributes' && element) {
        scan(element);
        continue;
      }
      const control = element?.closest(controls);
      if (control) hidePrompt(control);
      record.addedNodes.forEach(node => {
        if (node instanceof Element) scan(node);
      });
    }
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['aria-label', 'href', 'role'],
  });
})();
