// ============================================================
//  INITIATION AU DOM - Script interactif
// ============================================================

// ---- Utilitaire pour afficher les resultats ----
function showResult(id, text) {
    const el = document.getElementById(id);
    el.textContent = text;
}

// ============================================================
//  1. SELECTIONNER DES ELEMENTS
// ============================================================

// getElementById
function demoGetById() {
    const element = document.getElementById('demo-getbyid');
    showResult('result-getbyid',
        `Element trouve !\n` +
        `Tag : ${element.tagName}\n` +
        `ID : ${element.id}\n` +
        `Contenu : "${element.textContent}"`
    );
    element.style.background = '#fff3cd';
    setTimeout(() => { element.style.background = ''; }, 1500);
}

// querySelector
function demoQuerySelector() {
    // Reset styles
    document.querySelectorAll('.demo-qs-item').forEach(el => {
        el.style.background = '';
        el.style.fontWeight = '';
    });

    const element = document.querySelector('.demo-qs-item');
    element.style.background = '#d4edda';
    element.style.fontWeight = 'bold';

    showResult('result-qs',
        `querySelector('.demo-qs-item') a selectionne :\n` +
        `-> "${element.textContent.trim()}"\n` +
        `(Seul le PREMIER element correspondant est selectionne)`
    );
}

function demoQuerySelectorAttr() {
    document.querySelectorAll('.demo-qs-item').forEach(el => {
        el.style.background = '';
        el.style.fontWeight = '';
    });

    const element = document.querySelector('[data-color="bleu"]');
    element.style.background = '#cce5ff';
    element.style.fontWeight = 'bold';

    showResult('result-qs',
        `querySelector('[data-color="bleu"]') a selectionne :\n` +
        `-> "${element.textContent.trim()}"\n` +
        `data-color = "${element.getAttribute('data-color')}"`
    );
}

// querySelectorAll
function demoQuerySelectorAll(selector) {
    // Reset
    document.querySelectorAll('#demo-qsa-list li').forEach(el => {
        el.style.background = '';
        el.style.fontWeight = '';
    });

    const elements = document.querySelectorAll(`#demo-qsa-list ${selector}`);

    let result = `querySelectorAll('${selector}') a trouve ${elements.length} element(s) :\n`;
    elements.forEach((el, index) => {
        el.style.background = selector === '.fruit' ? '#d4edda' : '#fff3cd';
        el.style.fontWeight = 'bold';
        result += `  [${index}] "${el.textContent}"\n`;
    });

    showResult('result-qsa', result);
}

// ============================================================
//  2. MODIFIER LE CONTENU
// ============================================================

// textContent
function demoTextContent() {
    const el = document.getElementById('demo-textcontent');
    const input = document.getElementById('input-textcontent');
    const newText = input.value || 'Texte modifie avec textContent !';
    el.textContent = newText;

    showResult('result-textcontent',
        `el.textContent = "${newText}";\n` +
        `-> Le contenu a ete modifie en texte brut.\n` +
        `(Les balises HTML ne seront PAS interpretees)`
    );
}

function resetTextContent() {
    document.getElementById('demo-textcontent').textContent = 'Texte original';
    document.getElementById('input-textcontent').value = '';
    showResult('result-textcontent', 'Reinitialise !');
}

// innerHTML
function demoInnerHTML() {
    const el = document.getElementById('demo-innerhtml');
    el.innerHTML = `
        <strong style="color: #e94560;">Texte en gras</strong> et
        <em style="color: #0f3460;">texte en italique</em><br>
        <span style="font-size: 1.2rem;">Et meme du <u>texte souligne</u> !</span>
    `;

    showResult('result-innerhtml',
        `el.innerHTML a insere du HTML interprete !\n` +
        `Les balises <strong>, <em>, <u> sont rendues visuellement.`
    );
}

function resetInnerHTML() {
    document.getElementById('demo-innerhtml').innerHTML = 'Contenu original';
    showResult('result-innerhtml', 'Reinitialise !');
}

// innerText vs textContent
function demoInnerText() {
    const el = document.getElementById('demo-innertext');

    showResult('result-innertext',
        `textContent : "${el.textContent.replace(/\s+/g, ' ').trim()}"\n` +
        `innerText   : "${el.innerText.replace(/\s+/g, ' ').trim()}"\n\n` +
        `textContent recupere TOUT le texte (y compris cache).\n` +
        `innerText ne recupere que le texte VISIBLE.`
    );
}

// ============================================================
//  3. MODIFIER LES STYLES
// ============================================================

function demoStyleColor() {
    const el = document.getElementById('demo-style');
    const color = document.getElementById('style-color').value;
    el.style.color = color;
    showResult('result-style', `el.style.color = '${color}';`);
}

function demoStyleBg() {
    const el = document.getElementById('demo-style');
    const color = document.getElementById('style-bg').value;
    el.style.backgroundColor = color;
    showResult('result-style', `el.style.backgroundColor = '${color}';`);
}

function demoStyleSize() {
    const el = document.getElementById('demo-style');
    const size = document.getElementById('style-size').value;
    el.style.fontSize = size + 'px';
    document.getElementById('style-size-label').textContent = size + 'px';
    showResult('result-style', `el.style.fontSize = '${size}px';`);
}

function demoStyleRadius() {
    const el = document.getElementById('demo-style');
    const radius = document.getElementById('style-radius').value;
    el.style.borderRadius = radius + 'px';
    document.getElementById('style-radius-label').textContent = radius + 'px';
    showResult('result-style', `el.style.borderRadius = '${radius}px';`);
}

function resetStyles() {
    const el = document.getElementById('demo-style');
    el.style.cssText = '';
    document.getElementById('style-color').value = '#000000';
    document.getElementById('style-bg').value = '#e8f4f8';
    document.getElementById('style-size').value = '16';
    document.getElementById('style-size-label').textContent = '16px';
    document.getElementById('style-radius').value = '4';
    document.getElementById('style-radius-label').textContent = '4px';
    showResult('result-style', 'Styles reinitialises !');
}

// ============================================================
//  4. MANIPULER LES CLASSES
// ============================================================

function updateClassResult() {
    const el = document.getElementById('demo-classlist');
    const classes = [...el.classList].join(', ') || '(aucune classe)';
    showResult('result-classlist',
        `Classes actuelles : [${classes}]\n` +
        `el.className = "${el.className}"`
    );
}

function demoClassAdd() {
    document.getElementById('demo-classlist').classList.add('highlight');
    showResult('result-classlist',
        `el.classList.add('highlight');\n` +
        `Classes : [${[...document.getElementById('demo-classlist').classList].join(', ')}]`
    );
}

function demoClassRemove() {
    document.getElementById('demo-classlist').classList.remove('highlight');
    showResult('result-classlist',
        `el.classList.remove('highlight');\n` +
        `Classes : [${[...document.getElementById('demo-classlist').classList].join(', ')}]`
    );
}

function demoClassToggle() {
    const el = document.getElementById('demo-classlist');
    const result = el.classList.toggle('rounded');
    showResult('result-classlist',
        `el.classList.toggle('rounded') -> ${result}\n` +
        `(${result ? 'classe ajoutee' : 'classe retiree'})\n` +
        `Classes : [${[...el.classList].join(', ')}]`
    );
}

function demoClassToggleBig() {
    const el = document.getElementById('demo-classlist');
    const result = el.classList.toggle('big-text');
    showResult('result-classlist',
        `el.classList.toggle('big-text') -> ${result}\n` +
        `(${result ? 'classe ajoutee' : 'classe retiree'})\n` +
        `Classes : [${[...el.classList].join(', ')}]`
    );
}

function demoClassToggleShadow() {
    const el = document.getElementById('demo-classlist');
    const result = el.classList.toggle('shadow');
    showResult('result-classlist',
        `el.classList.toggle('shadow') -> ${result}\n` +
        `(${result ? 'classe ajoutee' : 'classe retiree'})\n` +
        `Classes : [${[...el.classList].join(', ')}]`
    );
}

// ============================================================
//  5. MANIPULER LES ATTRIBUTS
// ============================================================

function demoAttrRead() {
    const el = document.getElementById('demo-attr');
    showResult('result-attr',
        `getAttribute('href')   = "${el.getAttribute('href')}"\n` +
        `getAttribute('target') = "${el.getAttribute('target')}"\n` +
        `getAttribute('title')  = "${el.getAttribute('title')}"\n` +
        `getAttribute('data-count') = "${el.getAttribute('data-count')}"\n` +
        `dataset.count = "${el.dataset.count}"`
    );
}

function demoAttrSet() {
    const el = document.getElementById('demo-attr');
    el.setAttribute('href', 'https://developer.mozilla.org');
    el.textContent = 'Lien modifie vers MDN !';
    showResult('result-attr',
        `el.setAttribute('href', 'https://developer.mozilla.org');\n` +
        `-> href est maintenant : "${el.getAttribute('href')}"`
    );
}

function demoAttrTitle() {
    const el = document.getElementById('demo-attr');
    const newTitle = 'Titre modifie a ' + new Date().toLocaleTimeString();
    el.setAttribute('title', newTitle);
    showResult('result-attr',
        `el.setAttribute('title', '${newTitle}');\n` +
        `-> Survolez le lien pour voir le nouveau title !`
    );
}

function demoAttrData() {
    const el = document.getElementById('demo-attr');
    let count = parseInt(el.dataset.count || '0');
    count++;
    el.dataset.count = count;
    showResult('result-attr',
        `el.dataset.count = ${count};\n` +
        `-> Equivalent a : el.setAttribute('data-count', '${count}');\n` +
        `-> L'attribut HTML est maintenant : data-count="${count}"`
    );
}

// ============================================================
//  6. CREER ET SUPPRIMER DES ELEMENTS
// ============================================================

let createCounter = 0;

function demoCreateElement() {
    const container = document.getElementById('demo-create-container');
    const input = document.getElementById('input-create');

    // Supprimer le placeholder
    const placeholder = container.querySelector('.placeholder');
    if (placeholder) placeholder.remove();

    createCounter++;
    const text = input.value || `Element cree #${createCounter}`;

    // Creer l'element
    const newEl = document.createElement('div');
    newEl.className = 'created-element';
    newEl.textContent = text;

    // Ajouter un bouton de suppression
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.style.cssText = 'background:#e94560; padding:2px 8px; font-size:0.75rem;';
    deleteBtn.addEventListener('click', function () {
        newEl.remove();
        showResult('result-create', `el.remove(); -> Element supprime !`);
    });
    newEl.appendChild(deleteBtn);

    container.appendChild(newEl);
    input.value = '';

    showResult('result-create',
        `const newEl = document.createElement('div');\n` +
        `newEl.textContent = '${text}';\n` +
        `newEl.className = 'created-element';\n` +
        `container.appendChild(newEl);\n` +
        `-> Element ajoute au DOM !`
    );
}

function demoClearAll() {
    const container = document.getElementById('demo-create-container');
    container.innerHTML = '<p class="placeholder">Les elements apparaitront ici...</p>';
    createCounter = 0;
    showResult('result-create',
        `container.innerHTML = '';\n` +
        `-> Tous les enfants ont ete supprimes !`
    );
}

// insertBefore / prepend / appendChild
let insertCounter = 0;

function demoInsertBefore() {
    const list = document.getElementById('demo-insert-list');
    const items = list.children;
    if (items.length < 2) {
        showResult('result-insert', 'Pas assez d\'elements pour inserer avant le 2e !');
        return;
    }

    insertCounter++;
    const newLi = document.createElement('li');
    newLi.textContent = `Insere avant B (#${insertCounter})`;
    newLi.style.color = '#e94560';
    newLi.style.fontWeight = 'bold';

    // Trouver l'element B
    const refElement = items[1];
    list.insertBefore(newLi, refElement);

    showResult('result-insert',
        `const newLi = document.createElement('li');\n` +
        `newLi.textContent = 'Insere avant B';\n` +
        `list.insertBefore(newLi, list.children[1]);`
    );
}

function demoPrepend() {
    const list = document.getElementById('demo-insert-list');
    insertCounter++;
    const newLi = document.createElement('li');
    newLi.textContent = `Prepend (#${insertCounter})`;
    newLi.style.color = '#27ae60';
    newLi.style.fontWeight = 'bold';

    list.prepend(newLi);

    showResult('result-insert',
        `const newLi = document.createElement('li');\n` +
        `newLi.textContent = 'Prepend';\n` +
        `list.prepend(newLi); // Insere au tout debut`
    );
}

function demoAppendChild() {
    const list = document.getElementById('demo-insert-list');
    insertCounter++;
    const newLi = document.createElement('li');
    newLi.textContent = `appendChild (#${insertCounter})`;
    newLi.style.color = '#0f3460';
    newLi.style.fontWeight = 'bold';

    list.appendChild(newLi);

    showResult('result-insert',
        `const newLi = document.createElement('li');\n` +
        `newLi.textContent = 'appendChild';\n` +
        `list.appendChild(newLi); // Insere a la fin`
    );
}

function demoResetList() {
    const list = document.getElementById('demo-insert-list');
    list.innerHTML = `
        <li>Element A</li>
        <li>Element B</li>
        <li>Element C</li>
    `;
    insertCounter = 0;
    showResult('result-insert', 'Liste reinitialises !');
}

// Supprimer des elements
function removeSelf(btn) {
    const item = btn.parentElement;
    const text = item.firstChild.textContent.trim();
    item.remove();
    showResult('result-remove',
        `// Methode : el.remove()\n` +
        `element.remove();\n` +
        `-> "${text}" a ete supprime du DOM.`
    );
}

function demoRemoveFirst() {
    const container = document.getElementById('demo-remove-container');
    const first = container.querySelector('.removable-item');
    if (first) {
        const text = first.firstChild.textContent.trim();
        container.removeChild(first);
        showResult('result-remove',
            `// Methode : parent.removeChild(enfant)\n` +
            `container.removeChild(container.querySelector('.removable-item'));\n` +
            `-> "${text}" supprime.`
        );
    } else {
        showResult('result-remove', 'Plus aucun element a supprimer !');
    }
}

function demoRemoveLast() {
    const container = document.getElementById('demo-remove-container');
    const items = container.querySelectorAll('.removable-item');
    if (items.length > 0) {
        const last = items[items.length - 1];
        const text = last.firstChild.textContent.trim();
        last.remove();
        showResult('result-remove',
            `// Methode : el.remove()\n` +
            `const items = container.querySelectorAll('.removable-item');\n` +
            `items[items.length - 1].remove();\n` +
            `-> "${text}" supprime.`
        );
    } else {
        showResult('result-remove', 'Plus aucun element a supprimer !');
    }
}

function demoResetRemove() {
    const container = document.getElementById('demo-remove-container');
    container.innerHTML = `
        <div class="removable-item">Element 1 <button onclick="removeSelf(this)">X</button></div>
        <div class="removable-item">Element 2 <button onclick="removeSelf(this)">X</button></div>
        <div class="removable-item">Element 3 <button onclick="removeSelf(this)">X</button></div>
        <div class="removable-item">Element 4 <button onclick="removeSelf(this)">X</button></div>
    `;
    showResult('result-remove', 'Elements reinitialises !');
}

// ============================================================
//  7. GERER LES EVENEMENTS
// ============================================================

// Click event
document.addEventListener('DOMContentLoaded', function () {
    let clickCount = 0;

    const eventBtn = document.getElementById('demo-event-btn');
    eventBtn.addEventListener('click', function (e) {
        clickCount++;
        showResult('result-event',
            `Evenement : ${e.type}\n` +
            `Cible : ${e.target.tagName} "${e.target.textContent}"\n` +
            `Position : x=${e.clientX}, y=${e.clientY}\n` +
            `Nombre de clics : ${clickCount}`
        );
    });

    // Mouse move event
    const eventZone = document.getElementById('demo-event-zone');
    eventZone.addEventListener('mousemove', function (e) {
        const rect = eventZone.getBoundingClientRect();
        const x = Math.round(e.clientX - rect.left);
        const y = Math.round(e.clientY - rect.top);
        eventZone.textContent = `Position : x=${x}, y=${y}`;
        eventZone.style.background = `radial-gradient(circle at ${x}px ${y}px, #ffd700, #e8f4f8, #f0e6ff)`;
    });

    eventZone.addEventListener('mouseleave', function () {
        eventZone.textContent = 'Survolez cette zone et deplacez la souris';
        eventZone.style.background = '';
    });

    // Keyboard events
    const keyboardInput = document.getElementById('demo-keyboard');
    keyboardInput.addEventListener('keydown', function (e) {
        showResult('result-keyboard',
            `Evenement : keydown\n` +
            `Touche : "${e.key}" (code: ${e.code})\n` +
            `Modificateurs : Ctrl=${e.ctrlKey}, Shift=${e.shiftKey}, Alt=${e.altKey}\n` +
            `Valeur actuelle : "${e.target.value}"`
        );
    });

    // Focus events
    const focusInput = document.getElementById('demo-focus');
    focusInput.addEventListener('focus', function () {
        showResult('result-focus',
            `Evenement : focus\n` +
            `-> L'element a recu le focus (l'utilisateur a clique dessus)`
        );
        focusInput.style.borderColor = '#27ae60';
        focusInput.style.boxShadow = '0 0 0 3px rgba(39,174,96,0.2)';
    });

    focusInput.addEventListener('blur', function () {
        showResult('result-focus',
            `Evenement : blur\n` +
            `-> L'element a perdu le focus (l'utilisateur a clique ailleurs)`
        );
        focusInput.style.borderColor = '';
        focusInput.style.boxShadow = '';
    });

    focusInput.addEventListener('input', function (e) {
        showResult('result-focus',
            `Evenement : input\n` +
            `-> Valeur en cours de saisie : "${e.target.value}"\n` +
            `(Se declenche a chaque modification)`
        );
    });

    // preventDefault
    const preventLink = document.getElementById('demo-prevent');
    preventLink.addEventListener('click', function (e) {
        e.preventDefault();
        showResult('result-prevent',
            `e.preventDefault() a empeche la navigation !\n` +
            `Le lien pointe vers : ${e.target.href}\n` +
            `Mais le navigateur n'a PAS change de page.`
        );
    });
});

function demoPreventDefault() {
    showResult('result-prevent',
        `// Code utilise :\n` +
        `link.addEventListener('click', function(e) {\n` +
        `    e.preventDefault(); // Bloque la navigation\n` +
        `    console.log('Navigation annulee !');\n` +
        `});\n\n` +
        `-> Cliquez sur le lien ci-dessus pour tester !`
    );
}

// ============================================================
//  8. NAVIGUER DANS LE DOM
// ============================================================

function clearNavHighlights() {
    document.querySelectorAll('.nav-highlight').forEach(el => {
        el.classList.remove('nav-highlight');
    });
}

function demoNavParent() {
    clearNavHighlights();
    const selected = document.querySelector('.nav-child.selected');
    const parent = selected.parentElement;
    parent.classList.add('nav-highlight');

    showResult('result-nav',
        `const el = document.querySelector('.selected');\n` +
        `el.parentElement;\n` +
        `-> Tag: ${parent.tagName}, ID: "${parent.id}"\n` +
        `(Le conteneur parent est surligne en jaune)`
    );
}

function demoNavChildren() {
    clearNavHighlights();
    const container = document.getElementById('demo-nav-container');
    const children = container.children;

    let result = `const el = document.getElementById('demo-nav-container');\n`;
    result += `el.children; // ${children.length} enfant(s)\n`;
    result += `el.firstElementChild -> "${container.firstElementChild.textContent}"\n`;
    result += `el.lastElementChild  -> "${container.lastElementChild.textContent}"\n`;

    for (const child of children) {
        child.classList.add('nav-highlight');
    }

    showResult('result-nav', result);
}

function demoNavPrev() {
    clearNavHighlights();
    const selected = document.querySelector('.nav-child.selected');
    const prev = selected.previousElementSibling;

    if (prev) {
        prev.classList.add('nav-highlight');
        showResult('result-nav',
            `const el = document.querySelector('.selected');\n` +
            `el.previousElementSibling;\n` +
            `-> "${prev.textContent}" (surligne en jaune)`
        );
    } else {
        showResult('result-nav',
            `el.previousElementSibling -> null\n` +
            `(Pas d'element precedent !)`
        );
    }
}

function demoNavNext() {
    clearNavHighlights();
    const selected = document.querySelector('.nav-child.selected');
    const next = selected.nextElementSibling;

    if (next) {
        next.classList.add('nav-highlight');
        showResult('result-nav',
            `const el = document.querySelector('.selected');\n` +
            `el.nextElementSibling;\n` +
            `-> "${next.textContent}" (surligne en jaune)`
        );
    } else {
        showResult('result-nav',
            `el.nextElementSibling -> null\n` +
            `(Pas d'element suivant !)`
        );
    }
}

function demoNavClosest() {
    clearNavHighlights();
    const selected = document.querySelector('.nav-child.selected');
    const closest = selected.closest('.nav-parent');

    if (closest) {
        closest.classList.add('nav-highlight');
        showResult('result-nav',
            `const el = document.querySelector('.selected');\n` +
            `el.closest('.nav-parent');\n` +
            `-> Remonte dans l'arbre et trouve le premier ancetre\n` +
            `   correspondant au selecteur '.nav-parent'\n` +
            `   Tag: ${closest.tagName}, ID: "${closest.id}"`
        );
    }
}

function demoNavReset() {
    clearNavHighlights();
    showResult('result-nav', 'Reinitialise !');
}

// ============================================================
//  9. TERRAIN DE JEU (PLAYGROUND)
// ============================================================

function runPlayground() {
    const code = document.getElementById('playground-code').value;

    try {
        // Executer le code utilisateur
        eval(code);
        showResult('result-playground', 'Code execute avec succes !');
    } catch (error) {
        showResult('result-playground', `Erreur : ${error.message}`);
    }
}

function clearPlayground() {
    document.getElementById('playground-zone').innerHTML = '';
    showResult('result-playground', 'Zone de resultat videe.');
}

// ============================================================
//  Activation du defilement fluide pour la navigation
// ============================================================

document.querySelectorAll('#nav-sommaire a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
