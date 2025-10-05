document.addEventListener('DOMContentLoaded', function() {
    // --- CSRF Token Setup for AJAX ---
    const csrftoken = getCookie('csrftoken');

    // --- Sidebar Toggle Logic ---
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    if (sidebar && sidebarToggle) {
        const sidebarToggleIcon = document.getElementById('sidebar-toggle-icon');
        const sidebarTitle = document.getElementById('sidebar-title');
        const sidebarTexts = document.querySelectorAll('.sidebar-text');
        let isSidebarOpen = true;

        sidebarToggle.addEventListener('click', () => {
            isSidebarOpen = !isSidebarOpen;
            sidebar.classList.toggle('w-64', isSidebarOpen);
            sidebar.classList.toggle('w-20', !isSidebarOpen);
            sidebarTitle.classList.toggle('opacity-0', !isSidebarOpen);
            sidebarTexts.forEach(text => text.classList.toggle('opacity-0', !isSidebarOpen));
            sidebarToggleIcon.className = isSidebarOpen ? 'lucide-x' : 'lucide-menu';
        });
    }
    
    // --- Interactive Hover for Distribution Page ---
    document.querySelectorAll('.milestone-row').forEach(row => {
        const statusBtn = row.querySelector('.status-btn');
        if (statusBtn) {
            row.addEventListener('mouseenter', () => {
                if (!statusBtn.classList.contains('bg-green-500')) {
                    statusBtn.querySelector('.status-text').classList.add('hidden');
                    statusBtn.querySelector('.hover-text').classList.remove('hidden');
                }
            });
            row.addEventListener('mouseleave', () => {
                statusBtn.querySelector('.status-text').classList.remove('hidden');
                statusBtn.querySelector('.hover-text').classList.add('hidden');
            });
            statusBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const milestoneId = row.dataset.milestoneId;
                fetch(`/distribution/milestone/${milestoneId}/toggle/`, {
                    method: 'POST',
                    headers: {'X-CSRFToken': csrftoken, 'Content-Type': 'application/json'},
                })
                .then(response => response.json())
                .then(data => {
                    if (data.status === 'success') window.location.reload();
                });
            });
        }
    });

    // --- Interactive Hover for HR Page ---
    document.querySelectorAll('.permission-row').forEach(row => {
        const staticDiv = row.querySelector('.permission-static');
        const actionBtn = row.querySelector('.permission-action');
        row.addEventListener('mouseenter', () => {
            staticDiv.classList.add('hidden');
            actionBtn.classList.remove('hidden');
        });
        row.addEventListener('mouseleave', () => {
            staticDiv.classList.remove('hidden');
            actionBtn.classList.add('hidden');
        });
        actionBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const memberId = row.dataset.memberId;
            fetch(`/hr/member/${memberId}/toggle/`, {
                 method: 'POST',
                 headers: {'X-CSRFToken': csrftoken, 'Content-Type': 'application/json'},
            })
            .then(response => response.json())
            .then(data => {
                if(data.status === 'success') window.location.reload();
            });
        });
    });

    // --- AJAX Form Submission for Admin Page ---
    document.querySelectorAll('.ajax-form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            fetch(this.action, {
                method: 'POST',
                body: new FormData(this),
                headers: {'X-CSRFToken': csrftoken}
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    window.location.reload();
                }
            });
        });
    });
});

// --- Modal Logic ---
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

function closeModal() {
    if(modal) modal.classList.add('hidden');
}

const formConfigs = {
    // Dashboard Modals
    addTask: { title: 'Add New Task', action: '/', fields: [ {label: 'Task Name', name: 'name', type: 'text', required: true}, {label: 'Department', name: 'department', type: 'select', options: ['Pre-production', 'Production', 'Post-production', 'VFX']}, {label: 'Status', name: 'status', type: 'select', options: ['Not Started', 'In Progress', 'Completed']} ] },
    addBudget: { title: 'Add Budget Item', action: '/', fields: [ {label: 'Department/Category', name: 'name', type: 'text', required: true}, {label: 'Allocated Amount', name: 'allocated', type: 'number', step: '0.01', required: true}, {label: 'Amount Spent', name: 'spent', type: 'number', step: '0.01', initialValue: 0} ] },
    addSchedule: { title: 'Add Schedule Progress', action: '/', fields: [ {label: 'Day / Week', name: 'name', type: 'text', required: true}, {label: 'Progress (%)', name: 'progress', type: 'number', min: 0, max: 100, required: true} ] },
    // Page-specific Modals
    addPreProduction: { title: 'Add Pre-production Item', action: '/pre-production/', fields: [ {label: 'Checklist Item', name: 'name', type: 'text', required: true}, {label: 'Status', name: 'status', type: 'select', options: ['Pending', 'In Progress', 'Completed']} ] },
    addProductionLog: { title: 'Add Daily Production Log', action: '/production/', fields: [ {label: 'Day Number', name: 'day', type: 'number', required: true}, {label: 'Scenes Scheduled', name: 'scenes_scheduled', type: 'number', required: true}, {label: 'Scenes Completed', name: 'scenes_completed', type: 'number', required: true}, {label: 'Notes', name: 'notes', type: 'textarea'} ] },
    addPostProduction: { title: 'Add/Update Post-production Task', action: '/post-production/', fields: [ {label: 'Task Name', name: 'name', type: 'select', options: ['Editing', 'VFX', 'Sound Design', 'Color Grading']}, {label: 'Progress (%)', name: 'progress', type: 'number', min: 0, max: 100, required: true} ] },
    addDistribution: { title: 'Add Distribution Milestone', action: '/distribution/', fields: [ {label: 'Milestone', name: 'milestone', type: 'text', required: true}, {label: 'Target Date', name: 'date', type: 'date', required: true}, {label: 'Status', name: 'status', type: 'select', options: ['Planned', 'Completed']} ] },
    addFinance: { title: 'Add Financial Record', action: '/finance/', fields: [ {label: 'Item/Service', name: 'item', type: 'text', required: true}, {label: 'Amount', name: 'amount', type: 'number', step: '0.01', required: true}, {label: 'Category', name: 'category', type: 'text', required: true, placeholder: 'e.g., Camera, Catering'}, {label: 'Date', name: 'date', type: 'date', required: true} ] },
    addHR: { title: 'Add Crew Member', action: '/hr/', fields: [ {label: 'Name', name: 'name', type: 'text', required: true}, {label: 'Role', name: 'role', type: 'text', required: true}, {label: 'Contact (Email/Phone)', name: 'contact', type: 'text', required: true}, {label: 'Permissions', name: 'permissions', type: 'select', options: ['Read-Only', 'Can Edit']} ] },
};

function openModal(formType) {
    if (!modal || !formConfigs[formType]) return;

    const config = formConfigs[formType];
    modalTitle.innerText = config.title;

    let formHtml = `<form method="POST" action="${config.action}" class="space-y-4">
        <input type="hidden" name="csrfmiddlewaretoken" value="${getCookie('csrftoken')}">
        <input type="hidden" name="form_type" value="${formType}">`;

    config.fields.forEach(field => {
        formHtml += '<div>';
        formHtml += `<label class="block text-sm font-medium text-gray-300 mb-1">${field.label}</label>`;
        const commonAttrs = `name="${field.name}" ${field.required ? 'required' : ''} class="block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"`;

        if (field.type === 'select') {
            formHtml += `<select ${commonAttrs}>`;
            field.options.forEach(opt => formHtml += `<option value="${opt}">${opt}</option>`);
            formHtml += `</select>`;
        } else if (field.type === 'textarea') {
            formHtml += `<textarea ${commonAttrs}>${field.initialValue || ''}</textarea>`;
        } else {
            formHtml += `<input type="${field.type}" ${commonAttrs} ${field.step ? `step="${field.step}"` : ''} ${field.min ? `min="${field.min}"` : ''} ${field.max ? `max="${field.max}"` : ''} placeholder="${field.placeholder || ''}" value="${field.initialValue || ''}">`;
        }
        formHtml += '</div>';
    });

    formHtml += `<div class="flex justify-end pt-4 space-x-2">
        <button type="button" onclick="closeModal()" class="font-bold py-2 px-4 rounded-lg bg-gray-600 hover:bg-gray-500 text-white">Cancel</button>
        <button type="submit" class="font-bold py-2 px-4 rounded-lg bg-blue-500 hover:bg-blue-600 text-white">Submit</button>
    </div></form>`;

    modalBody.innerHTML = formHtml;
    modal.classList.remove('hidden');
}

function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

