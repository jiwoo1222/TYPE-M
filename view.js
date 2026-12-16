function makeElement(tagName, textContent = '', className = '') {
    const element = document.createElement(tagName);
    element.textContent = textContent;
    if (className) element.className = className;
    return element;
}

function makeButton(label, onClick, className = 'login-btn') {
    const button = makeElement('button', label, className);
    button.type = 'button';
    button.addEventListener("click", onClick);
    return button;
}

function focusPanel(panel) {
    const heading = panel.querySelector('h2');
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus();
    panel.scrollIntoView({ block: 'start' });
}

const JSON_BLOB_TYPE = 'application/json;charset=utf-8';
function downloadAsJSON(text, filename) {
    const url = URL.createObjectURL(new Blob([text], { type: JSON_BLOB_TYPE }));
    const link = makeElement('a');
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

Object.assign(globalThis.TypeM, { makeElement, makeButton, focusPanel, downloadAsJSON });
