(function() {
    // ----- DATA (exact records) -----
    const sessions = [
        {
            name: "November 2024",
            subjects: [
                { code: "P24CCC11", name: "Operations Research", int: 19, ext: 22, total: 41, result: "Reappear" },
                { code: "P24CCC12", name: "Advanced Financial Accounting", int: 18, ext: 38, total: 56, result: "Pass" },
                { code: "P24CCC13", name: "Office Automation", int: 17, ext: 34, total: 51, result: "Pass" },
                { code: "P24CCCP11", name: "LAB: Office Automation", int: 38, ext: 55, total: 93, result: "Pass" },
                { code: "P24CCE11", name: "Indirect Taxes", int: 18, ext: 42, total: 60, result: "Pass" }
            ]
        },
        {
            name: "April 2025",
            subjects: [
                { code: "P23CCC21", name: "Statistics for Research", int: 17, ext: 50, total: 67, result: "Pass" },
                { code: "P23CCC22", name: "Accounting for Business Decisions", int: 16, ext: 34, total: 50, result: "Pass" },
                { code: "P23CCC23", name: "Programming with VB.NET", int: 13, ext: 40, total: 53, result: "Pass" },
                { code: "P23CCCP21", name: "LAB :Programming with VB.NET", int: 32, ext: 39, total: 71, result: "Pass" },
                { code: "P23CCE21", name: "Research Methodology", int: 16, ext: 41, total: 57, result: "Pass" },
                { code: "P24CCC11", name: "Operations Research", int: 19, ext: 36, total: 55, result: "Pass" },
                { code: "P24MBN21", name: "Personal Health & Hygiene", int: 19, ext: 14, total: 33, result: "Reappear" }
            ]
        },
        {
            name: "November 2025",
            subjects: [
                { code: "P24CCC31", name: "Direct Taxes – I", int: 20, ext: 42, total: 62, result: "Pass" },
                { code: "P24CCC32", name: "Enterprise Promotion", int: 17, ext: 39, total: 56, result: "Pass" },
                { code: "P24CCC33", name: "Web Development Application", int: 17, ext: 34, total: 51, result: "Pass" },
                { code: "P24CCE31", name: "Corporate Accounting", int: 18, ext: 45, total: 63, result: "Pass" },
                { code: "P24MBN21", name: "Personal Health & Hygiene", int: 19, ext: 34, total: 53, result: "Pass" },
                { code: "P25CCCP31", name: "LAB: Web Development", int: 35, ext: 45, total: 80, result: "Pass" }
            ]
        }
    ];

    // ----- State -----
    let currentSession = 0;
    let currentSort = { col: null, dir: 'asc' };
    let filterText = '';

    const tabs = document.querySelectorAll('.tab');
    const searchInput = document.getElementById('searchInput');
    const tableWrapper = document.getElementById('tableWrapper');

    // ----- Helpers -----
    function filterSubjects(subjects) {
        if (!filterText) return subjects;
        const lower = filterText.toLowerCase();
        return subjects.filter(s => 
            s.code.toLowerCase().includes(lower) || 
            s.name.toLowerCase().includes(lower)
        );
    }

    function sortSubjects(subjects, col, dir) {
        if (!col) return subjects;
        return [...subjects].sort((a, b) => {
            let valA, valB;
            if (col === 'code') { valA = a.code; valB = b.code; }
            else if (col === 'name') { valA = a.name; valB = b.name; }
            else if (col === 'int') { valA = a.int; valB = b.int; }
            else if (col === 'ext') { valA = a.ext; valB = b.ext; }
            else if (col === 'total') { valA = a.total; valB = b.total; }
            else if (col === 'result') { valA = a.result; valB = b.result; }

            if (typeof valA === 'string') {
                const cmp = valA.localeCompare(valB);
                return dir === 'asc' ? cmp : -cmp;
            } else {
                return dir === 'asc' ? valA - valB : valB - valA;
            }
        });
    }

    function renderTable() {
        const session = sessions[currentSession];
        let subjects = session.subjects;
        subjects = filterSubjects(subjects);
        subjects = sortSubjects(subjects, currentSort.col, currentSort.dir);

        let html = `<table id="activeTable">
            <thead>
                <tr>
                    <th data-col="code">Subject Code <i class="fas fa-sort"></i></th>
                    <th data-col="name">Subject Name <i class="fas fa-sort"></i></th>
                    <th data-col="int">Internal <i class="fas fa-sort"></i></th>
                    <th data-col="ext">External <i class="fas fa-sort"></i></th>
                    <th data-col="total">Total <i class="fas fa-sort"></i></th>
                    <th data-col="result">Result <i class="fas fa-sort"></i></th>
                </tr>
            </thead>
            <tbody>`;

        if (subjects.length === 0) {
            html += `<tr><td colspan="6" style="text-align:center; padding:40px;">✨ No matching subjects</td></tr>`;
        } else {
            subjects.forEach(s => {
                const resultClass = s.result === 'Pass' ? 'pass' : 'reappear';
                html += `<tr>
                    <td>${s.code}</td>
                    <td>${s.name}</td>
                    <td>${s.int}</td>
                    <td>${s.ext}</td>
                    <td class="total-marks">${s.total}</td>
                    <td class="${resultClass}">${s.result}</td>
                </tr>`;
            });
        }

        html += `</tbody></table>`;
        tableWrapper.innerHTML = html;

        // Attach sorting listeners
        document.querySelectorAll('#activeTable th[data-col]').forEach(th => {
            th.addEventListener('click', function() {
                const col = this.dataset.col;
                if (currentSort.col === col) {
                    currentSort.dir = currentSort.dir === 'asc' ? 'desc' : 'asc';
                } else {
                    currentSort.col = col;
                    currentSort.dir = 'asc';
                }
                renderTable();
            });
        });

        // Update sort icons
        if (currentSort.col) {
            const ths = document.querySelectorAll('#activeTable th[data-col]');
            ths.forEach(th => {
                const col = th.dataset.col;
                const icon = th.querySelector('i');
                if (col === currentSort.col) {
                    icon.className = currentSort.dir === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
                } else {
                    icon.className = 'fas fa-sort';
                }
            });
        }
    }

    // ----- Event listeners -----
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentSession = parseInt(this.dataset.session);
            currentSort = { col: null, dir: 'asc' };
            renderTable();
        });
    });

    searchInput.addEventListener('input', (e) => {
        filterText = e.target.value;
        renderTable();
    });

    // Initial render
    renderTable();
})();