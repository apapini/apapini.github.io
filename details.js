// Open a linked section even when it is folded on arrival.
function showLinkedSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;

  let section = target.closest('details');
  let expanded = false;
  while (section) {
    if (!section.open) {
      section.open = true;
      expanded = true;
    }
    section = section.parentElement.closest('details');
  }
  if (expanded) target.scrollIntoView();
}

showLinkedSection();
window.addEventListener('hashchange', showLinkedSection);

// Print the complete document, then restore the reader's view.
let closedSections = [];
window.addEventListener('beforeprint', () => {
  if (closedSections.length) return;
  closedSections = Array.from(document.querySelectorAll('details:not([open])'));
  for (const section of closedSections) section.open = true;
});
window.addEventListener('afterprint', () => {
  for (const section of closedSections) section.open = false;
  closedSections = [];
});

const printButton = document.querySelector('[data-print]');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}
