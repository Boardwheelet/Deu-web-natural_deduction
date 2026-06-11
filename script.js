let newCompound = document.querySelector('#new-compound');
let addCompoundBtn = document.querySelector('#add-compound-btn');
let compoundList = document.querySelector('#compound-list');

addCompoundBtn.addEventListener('click', function() {
    // Create a new compound item
    let li = document.createElement('li');
    li.textContent = newCompound.value;

    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        compoundList.removeChild(li);
    });
    li.appendChild(btn);
    // Append the new compound item to the list 
    compoundList.appendChild(li);
    newCompound.value = ''; // Clear the input field after adding
    newCompound.focus(); // Focus back on the input field 
});

let newPrimary = document.querySelector('#new-primary');
let addPrimaryBtn = document.querySelector('#add-primary-btn');
let primaryList = document.querySelector('#primary-list');

addPrimaryBtn.addEventListener('click', function() {
    // Create a new primary item
    let li = document.createElement('li');
    li.textContent = newPrimary.value;

    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        primaryList.removeChild(li);
    });
    li.appendChild(btn);
    // Append the new primary item to the list
    primaryList.appendChild(li);
    newPrimary.value = ''; // Clear the input field after adding
    newPrimary.focus(); // Focus back on the input field
});

let newSymbolic = document.querySelector('#new-symbolic');
let symbolicReferences = [
    document.querySelector('#ns1'),
    document.querySelector('#ns2'),
    document.querySelector('#ns3')
];
let naturalDeductionRule = document.querySelector('#natual-deduction-rule');
let addSymbolicBtn = document.querySelector('#add-symbolic-btn');
let symbolicList = document.querySelector('#symbolic-list');

function insertSymbol(symbol) {
    let start = newSymbolic.selectionStart;
    let end = newSymbolic.selectionEnd;

    newSymbolic.value =
        newSymbolic.value.slice(0, start) + symbol + newSymbolic.value.slice(end);
    newSymbolic.focus();
    newSymbolic.setSelectionRange(start + symbol.length, start + symbol.length);
}

document.querySelector('#open-assumption-btn').addEventListener('click', function() {
    insertSymbol('[[');
});

document.querySelector('#close-assumption-btn').addEventListener('click', function() {
    insertSymbol(']]');
});

document.querySelector('#not-btn').addEventListener('click', function() {
    insertSymbol('∼');
});

document.querySelector('#and-btn').addEventListener('click', function() {
    insertSymbol('∧');
});

document.querySelector('#or-btn').addEventListener('click', function() {
    insertSymbol('∨');
});

document.querySelector('#imp-btn').addEventListener('click', function() {
    insertSymbol('→');
});

document.querySelector('#bi-imp-btn').addEventListener('click', function() {
    insertSymbol('↔');
});

addSymbolicBtn.addEventListener('click', function() {
    let proposition = newSymbolic.value.trim();

    if (proposition === '') {
        newSymbolic.focus();
        return;
    }

    let references = symbolicReferences
        .map(function(input) {
            return input.value.trim();
        })
        .filter(function(reference) {
            return reference !== '';
        });

    let li = document.createElement('li');
    li.className = 'symbolic-item';

    let row = document.createElement('div');
    row.className = 'symbolic-row';

    let propositionSpan = document.createElement('span');
    propositionSpan.className = 'symbolic-proposition';
    propositionSpan.textContent = proposition;

    let justificationSpan = document.createElement('span');
    justificationSpan.className = 'symbolic-justification';
    justificationSpan.textContent =
        (references.length > 0 ? references.join(', ') + ' ' : '') +
        naturalDeductionRule.value.trim();

    let btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        symbolicList.removeChild(li);
    });

    row.appendChild(propositionSpan);
    row.appendChild(justificationSpan);
    row.appendChild(btn);
    li.appendChild(row);
    symbolicList.appendChild(li);

    newSymbolic.value = '';
    symbolicReferences.forEach(function(input) {
        input.value = '';
    });
    newSymbolic.focus();
});
