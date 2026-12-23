function initCopyToClipboard() {
    const copySelector = '.btn-copy';
    const iconCopy = 'bi-copy'
    const iconCopied = 'bi-check-lg'

    const initCopyBtn = function(btn) {
        btn.title = "Copy to clipboard";
        btn.addEventListener('click', function(e) {
            e.preventDefault();

            // Get the adjacent pre
            const pre = btn.parentElement.querySelector('pre');

            // Get the text content of the pre
            const textToCopy = pre.textContent;

            // Copy to clipboard
            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    const i = btn.querySelector('i');

                    // Temporarily change button to show copied state
                    i.classList.remove(iconCopy);
                    i.classList.add(iconCopied);
                    i.title = "Copied!";

                    // Revert back after 2 seconds
                    setTimeout(() => {
                        i.classList.remove(iconCopied);
                        i.classList.add(iconCopy);
                        i.title = "Copy to clipboard";
                    }, 1000);
                })
                .catch(err => {
                    console.error('Failed to copy: ', err);
                });
        });
    };

    document.querySelectorAll(copySelector).forEach(el => initCopyBtn(el));
    new MutationObserver(mutations => {
        mutations
            .flatMap(mutation => [...mutation.addedNodes])
            .filter(node => node.nodeType === 1) // Only element nodes
            .forEach(node => {
                if (node.matches(copySelector)) { initCopyBtn(node); }
                node.querySelectorAll(copySelector).forEach(el => initCopyBtn(el));
            });
    }).observe(document.body, {
        childList: true,
        subtree: true
    });
}

function initNewsletterForm() {
    let newsletterForm = document.getElementById('newsletter-form');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const form = e.target;

        if (!form.checkValidity()) {
            e.stopPropagation();
            form.classList.add('was-validated');
            return;
        }

        const email = document.getElementById('newsletter-email').value;

        // Create URL with JSONP callback
        const timestamp = new Date().getTime();
        const callbackName = `ml_callback_${timestamp}`;
        const baseUrl = 'https://sprinters.us16.list-manage.com/subscribe/post-json';
        const queryParams = new URLSearchParams({
            u: '9fdbd60c88530df7c7e182221',
            id: '1758545ed5',
            f_id: '00cbc2e1f0',
            EMAIL: email,
            c: callbackName
        });

        // Define callback function
        window[callbackName] = function(response) {
            if (response.result === 'success') {
                newsletterForm.classList.add('d-none');
                document.getElementById('newsletter-confirm').textContent = "Thanks for joining! We sent a confirmation email to " + email;
                document.getElementById('newsletter-confirm').classList.remove('d-none');
            }

            // Cleanup
            document.body.removeChild(script);
            delete window[callbackName];
        };

        // Create and append script element
        const script = document.createElement('script');
        script.src = `${baseUrl}?${queryParams.toString()}`;
        document.body.appendChild(script);
    });
}

function initTooltips() {
    const tooltipSelector = '[data-bs-toggle="tooltip"]';

    // Needed due to https://github.com/twbs/bootstrap/issues/36399
    const tooltipAllowList = bootstrap.Tooltip.Default.allowList;
    tooltipAllowList.table = [];
    tooltipAllowList.thead = [];
    tooltipAllowList.tbody = [];
    tooltipAllowList.th = [];
    tooltipAllowList.tr = [];
    tooltipAllowList.td = [];

    const initTooltip = el => new bootstrap.Tooltip(el, {allowList: tooltipAllowList});
    const disposeTooltip = el => bootstrap.Tooltip.getInstance(el)?.dispose();

    document.querySelectorAll(tooltipSelector).forEach(el => initTooltip(el));

    document.body.addEventListener('htmx:afterSettle', event => {
        event.detail.elt.querySelectorAll(tooltipSelector).forEach(el => initTooltip(el));
    });

    document.body.addEventListener('htmx:beforeSwap', event => {
        event.detail.target.querySelectorAll(tooltipSelector).forEach(el => disposeTooltip(el));
    });
}

// Filters and sorts the instance families table of /docs/instances (_includes/instance-families.html). Each family
// row is followed by the collapsed row of its sizes, which moves and hides along with it. The filters apply to the
// sizes: a family shows only those matching them all, and hides when none does.
function initInstanceFamilies() {
    const form = document.querySelector('.instance-filters');
    const table = document.querySelector('.instance-types');
    if (!form || !table) return;

    const tbody = table.tBodies[0];
    const empty = tbody.querySelector('.instance-filter-empty');
    const families = [...tbody.querySelectorAll('tr.instance-family')].map(row => ({
        row,
        sizes: row.nextElementSibling,
        types: [...row.nextElementSibling.querySelectorAll('tr[data-type]')].map(tr => ({
            tr,
            type: tr.dataset.type,
            vcpus: Number(tr.dataset.vcpus),
            ram: Number(tr.dataset.ram),
            nvme: Number(tr.dataset.nvme),
        })),
        family: row.dataset.family,
        category: row.dataset.category,
        vendor: row.dataset.vendor,
        // The family's largest size, by which the vCPUs and RAM headers sort
        vcpus: Number(row.dataset.vcpus),
        ram: Number(row.dataset.ram),
        // The family's largest NVMe disk, 0 without NVMe
        nvme: Number(row.dataset.nvme),
        kvm: row.dataset.kvm === 'true',
    }));
    const totalTypes = families.reduce((total, f) => total + f.types.length, 0);
    const count = form.querySelector('.instance-filter-count');
    const reset = form.querySelector('.instance-filter-reset');
    const vendorOrder = {intel: 0, amd: 1, graviton: 2};
    const byFamily = (a, b) => a.family.localeCompare(b.family, 'en', {numeric: true});
    // Reversing a sort only reverses its column: ties stay in family order
    const comparators = {
        family: byFamily,
        vendor: (a, b) => vendorOrder[a.vendor] - vendorOrder[b.vendor],
        vcpus: (a, b) => a.vcpus - b.vcpus,
        ram: (a, b) => a.ram - b.ram,
        nvme: (a, b) => a.nvme - b.nvme,
        // Families with the capability first
        kvm: (a, b) => b.kvm - a.kvm,
    };
    // Family toggles between ascending and descending. Every other header cycles through ascending, descending and
    // back to the default order, by family ascending.
    const defaultSort = {key: 'family', ascending: true};
    let sort = defaultSort;

    const checked = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);

    const apply = function () {
        const search = form.elements.family.value.trim().toLowerCase();
        const categories = checked('category');
        const vendors = checked('vendor');
        const kvm = form.elements.kvm.checked;
        const minVcpus = Number(form.elements.vcpus.value) || 0;
        const minRam = Number(form.elements.ram.value) || 0;
        const minNvme = Number(form.elements.nvme.value) || 0;

        const compare = comparators[sort.key];
        // Families without NVMe come last whichever way NVMe is sorted
        const withoutNvmeLast = (a, b) => sort.key === 'nvme' ? (a.nvme === 0) - (b.nvme === 0) : 0;
        const sorted = [...families].sort((a, b) => withoutNvmeLast(a, b) || (sort.ascending ? compare(a, b) : compare(b, a)) || byFamily(a, b));
        let shown = 0;
        let shownTypes = 0;
        sorted.forEach(f => {
            const familyMatches = (categories.length === 0 || categories.includes(f.category))
                && (vendors.length === 0 || vendors.includes(f.vendor))
                && (!kvm || f.kvm);
            let matchingTypes = 0;
            f.types.forEach(t => {
                const matches = familyMatches && t.type.includes(search) && t.vcpus >= minVcpus && t.ram >= minRam && t.nvme >= minNvme;
                t.tr.hidden = !matches;
                if (matches) matchingTypes++;
            });
            const visible = matchingTypes > 0;
            f.row.hidden = !visible;
            f.sizes.hidden = !visible;
            if (visible) shown++;
            shownTypes += matchingTypes;
            tbody.insertBefore(f.row, empty);
            tbody.insertBefore(f.sizes, empty);
        });

        count.textContent = `${shown} of ${families.length} families, ${shownTypes} of ${totalTypes} instance types`;
        empty.classList.toggle('d-none', shown > 0);
        const filtered = search || categories.length || vendors.length || kvm || minVcpus || minRam || minNvme;
        reset.classList.toggle('d-none', !filtered);

        table.querySelectorAll('.instance-sort').forEach(button => {
            const active = button.dataset.sort === sort.key;
            const numeric = ['vcpus', 'ram', 'nvme'].includes(button.dataset.sort);
            const alpha = button.dataset.sort === 'family' || button.dataset.sort === 'vendor';
            const icon = button.querySelector('i');
            const kind = numeric ? 'numeric-' : alpha ? 'alpha-' : '';
            icon.className = 'bi' + (active ? ` bi-sort-${kind}${sort.ascending ? 'down' : 'up'}${kind ? (sort.ascending ? '' : '-alt') : ''}` : '');
            if (active) button.setAttribute('aria-sort', sort.ascending ? 'ascending' : 'descending');
            else button.removeAttribute('aria-sort');
        });
    };

    form.addEventListener('input', apply);
    reset.addEventListener('click', function (e) {
        e.preventDefault();
        form.reset();
        apply();
    });
    table.querySelectorAll('.instance-sort').forEach(button => button.addEventListener('click', function () {
        const key = button.dataset.sort;
        if (sort.key !== key) sort = {key, ascending: true};
        else if (key === 'family') sort = {key, ascending: !sort.ascending};
        else sort = sort.ascending ? {key, ascending: false} : defaultSort;
        apply();
    }));
    apply();

    // Links from other pages point at #types to look an instance type up: start them in the search. Not on touch
    // screens, where focusing pops up the keyboard.
    const search = form.elements.family;
    const focusOnTypes = () => {
        if (location.hash === '#types' && !matchMedia('(pointer: coarse)').matches) search.focus();
    };
    // Not before load: jumping to the fragment resets the focus
    window.addEventListener('load', focusOnTypes);
    window.addEventListener('hashchange', focusOnTypes);
    // "/" focuses the search, as on GitHub, unless typing somewhere already
    document.addEventListener('keydown', function (e) {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
        const target = e.target;
        if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
        e.preventDefault();
        search.focus();
        search.select();
    });
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('h2[id],h3[id],h4[id]').forEach(function(link) {
        link.addEventListener('click', function() {
            window.location.hash = `#${(this.getAttribute('id'))}`;
        });
    });

    initCopyToClipboard();
    initTooltips();
    initInstanceFamilies();
});
