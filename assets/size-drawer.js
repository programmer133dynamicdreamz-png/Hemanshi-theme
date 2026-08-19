const initSizeDrawer = () => {
  document.querySelectorAll('[data-size-drawer]').forEach((drawer) => {
    if (drawer.dataset.sizeDrawerInitialized === 'true') return;
    drawer.dataset.sizeDrawerInitialized = 'true';

    const toggleButton = drawer.querySelector('[data-size-drawer-toggle]');
    const closeButtons = drawer.querySelectorAll('[data-size-drawer-close]');
    const panel = drawer.querySelector('[data-size-drawer-panel]');
    const backdrop = drawer.querySelector('[data-size-drawer-backdrop]');
    const valueText = drawer.querySelector('[data-size-drawer-value]');
    const optionInputs = drawer.querySelectorAll('[data-size-drawer-option-input]');
    const optionLabels = drawer.querySelectorAll('[data-size-drawer-option-label]');
    const inputs = Array.from(drawer.querySelectorAll('[data-size-drawer-input]'));
    const portal = document.body;

    const getSummary = () => {
      const selectedGroups = inputs
        .map((input) => ({
          group: input.dataset.sizeDrawerInput,
          value: input.value,
        }))
        .filter((item) => item.value && item.value !== '')
        .map((item) => item.value);

      if (selectedGroups.length === 0) return 'Choose size';
      return selectedGroups.join(' / ');
    };

    const updateSummary = () => {
      if (!valueText) return;
      valueText.textContent = getSummary();
    };

    const closeDrawer = () => {
      if (!panel) return;
      panel.dataset.open = 'false';
      panel.setAttribute('aria-hidden', 'true');
      toggleButton?.setAttribute('aria-expanded', 'false');
      backdrop?.setAttribute('hidden', '');
      if (panel.parentNode === portal) {
        drawer.appendChild(panel);
        drawer.appendChild(backdrop);
      }
    };

    const openDrawer = () => {
      if (!panel) return;
      if (portal && panel.parentNode !== portal) {
        portal.appendChild(backdrop);
        portal.appendChild(panel);
      }
      panel.dataset.open = 'true';
      panel.setAttribute('aria-hidden', 'false');
      toggleButton?.setAttribute('aria-expanded', 'true');
      backdrop?.removeAttribute('hidden');
    };

    const selectOption = (group, value, inputElement) => {
      if (!group || value == null) return;

      const hiddenInput = drawer.querySelector(`[data-size-drawer-input="${group}"]`);
      if (hiddenInput) hiddenInput.value = value;

      optionLabels.forEach((label) => {
        if (label.dataset.optionGroup === group) {
          const selected = label.dataset.sizeValue === value;
          label.dataset.selected = selected ? 'true' : 'false';
          label.setAttribute('aria-checked', selected ? 'true' : 'false');
        }
      });

      if (inputElement) inputElement.checked = true;
      updateSummary();
    };

    const onOptionChange = (event) => {
      const input = event.target.closest('[data-size-drawer-option-input]');
      if (!input) return;
      const group = input.dataset.optionGroup;
      const value = input.value;
      selectOption(group, value, input);
    };

    toggleButton?.addEventListener('click', () => {
      if (panel?.dataset.open === 'true') {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    closeButtons.forEach((button) => button.addEventListener('click', closeDrawer));

    backdrop?.addEventListener('click', closeDrawer);
    drawer.addEventListener('change', onOptionChange);

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (panel?.dataset.open !== 'true') return;
      closeDrawer();
    });

    updateSummary();
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSizeDrawer);
} else {
  initSizeDrawer();
}
