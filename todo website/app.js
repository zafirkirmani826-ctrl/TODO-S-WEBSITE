/**
 * ==========================================================================
 * TaskVibe // Premium Enterprise Front-End Task Application Architecture
 * ==========================================================================
 * * DESIGN ARCHITECTURE STANDARD:
 * This script handles all mutations using an isolated core in-memory array state.
 * No data binding exists to native local storage pipelines, establishing full
 * structural decoupling. To connect to Supabase or other microservice backend:
 * Simply adapt the CRUD Mock functions inside the 'SUPABASE CRADLE LAYER' block.
 */

// Global Application Core State Reference
let globalTasksArray = [];

// Track active filters globally to ensure consistent state matching
const activeFilterContext = {
    status: 'all',
    priority: 'all',
    searchQuery: '',
    sortBy: 'newest'
};

/**
 * ==========================================================================
 * SUPABASE CRADLE LAYER (Backend Connection Protocol Interface Wrapper)
 * ==========================================================================
 * Replace individual function blocks below directly with custom Supabase clients
 * e.g., const { data, error } = await supabase.from('tasks').select('*')
 */

/**
 * Simulates remote pipeline asynchronous download retrieval structure.
 * Returns an empty array ensuring the dashboard loads clean without pre-existing tasks.
 */
async function apiFetchAllTasks() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([]); 
        }, 1200); // Simulated network latency for skeleton load visualization
    });
}

/**
 * Simulates creation validation persistence on a remote backend.
 */
async function apiCreateTaskRecord(taskObject) {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true, record: taskObject }), 150);
    });
}

/**
 * Simulates partial/full patch updates inside database structures.
 */
async function apiUpdateTaskRecord(updatedObject) {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true, record: updatedObject }), 150);
    });
}

/**
 * Simulates server row deletion.
 */
async function apiDeleteTaskRecord(taskId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true, id: taskId }), 150);
    });
}

/**
 * ==========================================================================
 * APPLICATION INITIALIZATION CORE ENGINE
 * ==========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    initializeDashboardApplication();
});

/**
 * Setup systems configuration routing variables, execute async loads, and bind interface hooks.
 */
async function initializeDashboardApplication() {
    renderDateDisplayHeader();
    renderSkeletonLoaders();
    registerDOMEventBindings();
    
    try {
        // Run remote fetch simulation data sequence
        globalTasksArray = await apiFetchAllTasks();
        dismissStartupLoader();
        refreshWorkspaceView();
        showToastNotification("Workspace connection established successfully.", "success");
    } catch (err) {
        dismissStartupLoader();
        showToastNotification("Error synchronizing enterprise remote cluster.", "error");
    }
}

/**
 * Resolves local chronological parameters to display localized context metadata in hero section.
 */
function renderDateDisplayHeader() {
    const dateElement = document.getElementById('currentDateStr');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.innerText = new Date().toLocaleDateString('en-US', options);
    }
}

/**
 * Dismisses primary viewport blocking initialization asset screen.
 */
function dismissStartupLoader() {
    const loader = document.getElementById('startupLoader');
    if (loader) {
        loader.classList.add('dismissed');
        setTimeout(() => loader.remove(), 400);
    }
}

/**
 * ==========================================================================
 * CORE EVENT SELECTION MATRIX AND ROUTING BINDINGS
 * ==========================================================================
 */
function registerDOMEventBindings() {
    // Form submission processing pipeline interception
    const taskForm = document.getElementById('taskForm');
    if (taskForm) {
        taskForm.addEventListener('submit', handleTaskFormSubmit);
    }

    // Input monitoring configuration loops for removing validation errors dynamically
    const dynamicInputs = document.querySelectorAll('#taskForm .form-input');
    dynamicInputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== "") {
                input.parentElement.classList.remove('invalid');
            }
        });
    });

    // Form button state cleanup manual restoration override triggering
    const btnResetForm = document.getElementById('btnResetForm');
    if (btnResetForm) {
        btnResetForm.addEventListener('click', () => {
            const form = document.getElementById('taskForm');
            form.reset();
            document.querySelectorAll('#taskForm .input-group').forEach(group => group.classList.remove('invalid'));
            showToastNotification("Creation form parameters flushed.", "warning");
        });
    }

    // Real-time structural keyboard string evaluation matching search hooks
    const searchBar = document.getElementById('searchBar');
    if (searchBar) {
        searchBar.addEventListener('input', (e) => {
            activeFilterContext.searchQuery = e.target.value.toLowerCase();
            refreshWorkspaceView();
        });
    }

    // Interactive button filtering parameters configuration matching loops
    bindFilterGroupInteraction('statusFilterGroup', 'status');
    bindFilterGroupInteraction('priorityFilterGroup', 'priority');

    // Categorization data element sort ordering array modification selector elements
    const sortControl = document.getElementById('sortControl');
    if (sortControl) {
        sortControl.addEventListener('change', (e) => {
            activeFilterContext.sortBy = e.target.value;
            refreshWorkspaceView();
        });
    }

    // Modal close interface system action listener assignment loops
    document.querySelectorAll('.close-modal-btn, .cancel-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetModalId = btn.getAttribute('data-modal') || e.target.closest('.modal-overlay').id;
            closeModalFrame(targetModalId);
        });
    });

    // Edit modal payload processing interception verification loops
    const editTaskForm = document.getElementById('editTaskForm');
    if (editTaskForm) {
        editTaskForm.addEventListener('submit', handleEditFormSubmit);
    }

    // Row deletion critical decision action handler verification processing
    const btnConfirmDelete = document.getElementById('btnConfirmDelete');
    if (btnConfirmDelete) {
        btnConfirmDelete.addEventListener('click', executeConfirmedDeletionSequence);
    }

    // Empty state alternative call-to-action simulation configuration setup hooks
    const emptyStateCreateBtn = document.getElementById('emptyStateCreateBtn');
    if (emptyStateCreateBtn) {
        emptyStateCreateBtn.addEventListener('click', provisionSampleTaskDataRecord);
    }

    // Light / Dark Theme Toggle Feature Hook
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    if (themeToggleBtn && themeIcon) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            if (document.body.classList.contains('light-mode')) {
                themeIcon.className = 'fa-regular fa-sun';
                showToastNotification("Switched to Light Interface Variant.", "info");
            } else {
                themeIcon.className = 'fa-regular fa-moon';
                showToastNotification("Switched to Premium Dark Interface Variant.", "info");
            }
        });
    }

    // Dynamic Activity Log Dropdown Toggle Feature Hook
    const notificationBell = document.getElementById('notificationBell');
    const notificationMenu = document.getElementById('notificationMenu');
    if (notificationBell && notificationMenu) {
        notificationBell.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationMenu.classList.toggle('hidden');
            // Reset badge indicator when view is opened
            document.getElementById('bellBadge').classList.add('hidden');
        });
        document.addEventListener('click', () => notificationMenu.classList.add('hidden'));
        notificationMenu.addEventListener('click', (e) => e.stopPropagation());
    }
}

/**
 * Standardizes selection interactions across custom dashboard navigation element tracking filter arrays.
 */
function bindFilterGroupInteraction(groupId, filterKey) {
    const container = document.getElementById(groupId);
    if (!container) return;

    container.addEventListener('click', (e) => {
        const button = e.target.closest('.filter-btn');
        if (!button) return;

        container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        button.classList.add('active');

        activeFilterContext[filterKey] = button.getAttribute('data-value');
        refreshWorkspaceView();
    });
}

/**
 * ==========================================================================
 * WORKSPACE RENDERING FLOW ENGINE & STATE FILTERS MATCHING PIPELINE
 * ==========================================================================
 */

/**
 * Clears view, evaluates analytical indicators, and loops matches into the view container.
 */
function refreshWorkspaceView() {
    const listContainer = document.getElementById('taskListContainer');
    const emptyState = document.getElementById('emptyState');
    if (!listContainer) return;

    // Filter and Sort core data array state evaluation variables
    let computedDisplayArray = globalTasksArray.filter(task => {
        const matchesStatus = (activeFilterContext.status === 'all') || 
                            (activeFilterContext.status === 'completed' && task.completed) || 
                            (activeFilterContext.status === 'pending' && !task.completed);

        const matchesPriority = (activeFilterContext.priority === 'all') || 
                              (task.priority === activeFilterContext.priority);

        const matchesSearch = task.title.toLowerCase().includes(activeFilterContext.searchQuery) || 
                            task.description.toLowerCase().includes(activeFilterContext.searchQuery);

        return matchesStatus && matchesPriority && matchesSearch;
    });

    // Execute sorting computation criteria metrics calculation pass
    computedDisplayArray.sort((a, b) => {
        if (activeFilterContext.sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
        if (activeFilterContext.sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
        if (activeFilterContext.sortBy === 'dueDateAsc') return new Date(a.dueDate) - new Date(b.dueDate);
        if (activeFilterContext.sortBy === 'dueDateDesc') return new Date(b.dueDate) - new Date(a.dueDate);
        return 0;
    });

    // Update global top bar statistics dashboards
    calculateDashboardStatistics();

    // Clear dynamic rendering node wrapper interface target positions
    listContainer.innerHTML = '';

    if (computedDisplayArray.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    // Run structural iteration array elements expansion sequence processing loops
    computedDisplayArray.forEach(task => {
        const cardMarkup = assembleTaskCardHTMLComponent(task);
        listContainer.appendChild(cardMarkup);
    });
}

/**
 * Constructs structural DOM trees implementing modern styling, badges, progress bars, and operations.
 */
function assembleTaskCardHTMLComponent(task) {
    const card = document.createElement('div');
    card.className = `glass-card task-card priority-${task.priority} ${task.completed ? 'completed' : ''}`;
    card.id = `card-${task.id}`;

    // Format human-readable date strings from raw objects
    const createdDateFormatted = new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const dueDateFormatted = new Date(task.dueDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    card.innerHTML = `
        <input type="checkbox" class="task-native-checkbox" ${task.completed ? 'checked' : ''} onchange="processTaskToggleCompletion('${task.id}')">
        <div class="task-card-content">
            <div class="task-card-header">
                <h4 class="task-card-title">${escapeHTMLString(task.title)}</h4>
                <div class="task-card-actions">
                    <button class="action-icon-btn" data-tooltip="Inspect Object" onclick="processTaskInspectOpen('${task.id}')">
                        <i class="fa-regular fa-eye"></i>
                    </button>
                    <button class="action-icon-btn" data-tooltip="Duplicate Node" onclick="processTaskDuplicateRecord('${task.id}')">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                    <button class="action-icon-btn" data-tooltip="Modify Parameters" onclick="processTaskEditOpen('${task.id}')">
                        <i class="fa-regular fa-pen-to-square"></i>
                    </button>
                    <button class="action-icon-btn" data-tooltip="Purge Record" onclick="processTaskDeletionOpen('${task.id}')">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </div>
            <p class="task-card-description">${escapeHTMLString(task.description)}</p>
            <div class="task-card-meta">
                <span class="badge badge-category">${escapeHTMLString(task.category)}</span>
                <span class="badge badge-${task.priority.toLowerCase()}">${task.priority} Priority</span>
                <span class="badge badge-${task.completed ? 'completed' : 'pending'}">${task.completed ? 'Completed' : 'Pending'}</span>
                <span class="meta-date" data-tooltip="Target Operational Terminus"><i class="fa-regular fa-calendar text-warning"></i> Due: ${dueDateFormatted}</span>
                <span class="meta-date" data-tooltip="Node Creation Timestamp"><i class="fa-solid fa-code-commit"></i> Created: ${createdDateFormatted}</span>
            </div>
            <div class="task-progress-wrapper">
                <div class="task-progress-track">
                    <div class="task-progress-fill" style="width: ${task.completed ? '100%' : '35%'}"></div>
                </div>
                <span class="task-progress-text">${task.completed ? '100%' : '35%'}</span>
            </div>
        </div>
    `;
    return card;
}

/**
 * Renders skeleton visualization panels inside task lists during loading.
 */
function renderSkeletonLoaders() {
    const listContainer = document.getElementById('taskListContainer');
    if (!listContainer) return;

    listContainer.innerHTML = Array(3).fill(0).map(() => `
        <div class="skeleton-card">
            <div class="skeleton-line skeleton-title"></div>
            <div class="skeleton-line skeleton-desc"></div>
            <div class="skeleton-line skeleton-desc" style="width: 60%"></div>
            <div class="skeleton-line skeleton-meta"></div>
        </div>
    `).join('');
}

/**
 * Evaluates core task parameters array to recalculate numbers and update counters.
 */
function calculateDashboardStatistics() {
    const total = globalTasksArray.length;
    const completed = globalTasksArray.filter(t => t.completed).length;
    const pending = total - completed;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Direct interface injection values update loops animations matching
    animateNumericalCounterChange('statTotalTasks', total);
    animateNumericalCounterChange('statCompletedTasks', completed);
    animateNumericalCounterChange('statPendingTasks', pending);
    
    const rateElement = document.getElementById('statCompletionRate');
    if (rateElement) rateElement.innerText = `${rate}%`;

    const progressTrackBar = document.getElementById('statProgressBar');
    if (progressTrackBar) progressTrackBar.style.width = `${rate}%`;
}

/**
 * Creates sliding micro-interpolations for changing dashboard statistical metric numbers.
 */
function animateNumericalCounterChange(elementId, targetValue) {
    const targetEl = document.getElementById(elementId);
    if (!targetEl) return;

    let currentValue = parseInt(targetEl.innerText) || 0;
    if (currentValue === targetValue) {
        targetEl.innerText = targetValue;
        return;
    }

    targetEl.innerText = targetValue;
}

/**
 * Pushes log messages onto the custom activities navigation interface tracking layout.
 */
function pushLogNotification(activityMessage) {
    const list = document.getElementById('notificationList');
    const badge = document.getElementById('bellBadge');
    if (!list) return;

    // Flush placeholder text on first live addition
    if (list.innerHTML.includes("No recent activities")) {
        list.innerHTML = '';
    }

    badge.classList.remove('hidden');

    const item = document.createElement('div');
    item.className = 'notification-item';
    item.innerHTML = `
        <div style="font-weight:500; color:var(--text-primary); margin-bottom:2px;">Task Event Logged</div>
        <div>${activityMessage}</div>
        <div style="font-size:0.7rem; color:var(--accent); margin-top:4px;">Just now</div>
    `;
    list.insertBefore(item, list.firstChild);
}

/**
 * ==========================================================================
 * RECORD MUTATION TRANSACTION LOGIC OPERATIONS (CRUD PROXIES)
 * ==========================================================================
 */

/**
 * Handles creation panel processing, validates inputs, transforms values, and appends rows.
 */
async function handleTaskFormSubmit(e) {
    e.preventDefault();
    
    const titleEl = document.getElementById('taskTitle');
    const descEl = document.getElementById('taskDescription');
    const catEl = document.getElementById('taskCategory');
    const priEl = document.getElementById('taskPriority');
    const dateEl = document.getElementById('taskDueDate');

    // Run custom input group verification validation processing sequences
    let isFormStateValid = true;
    [titleEl, descEl, catEl, priEl, dateEl].forEach(element => {
        if (!element || element.value.trim() === "") {
            element.parentElement.classList.add('invalid');
            isFormStateValid = false;
        } else {
            element.parentElement.classList.remove('invalid');
        }
    });

    if (!isFormStateValid) {
        showToastNotification("Validation exception: Required fields are incomplete.", "error");
        return;
    }

    const payloadNewObject = {
        id: `task-${Math.random().toString(36).substr(2, 9)}`,
        title: titleEl.value.trim(),
        description: descEl.value.trim(),
        priority: priEl.value,
        category: catEl.value,
        dueDate: dateEl.value,
        completed: false,
        createdAt: new Date().toISOString()
    };

    // Transition data structures via the abstract simulation layer
    const response = await apiCreateTaskRecord(payloadNewObject);
    if (response.success) {
        globalTasksArray.unshift(response.record);
        pushLogNotification(`"${payloadNewObject.title}" has been successfully added.`); // Active notification capture hook
        e.target.reset();
        refreshWorkspaceView();
        showToastNotification("New enterprise task resource deployed successfully.", "success");
    }
}

/**
 * Toggles a task's completion status.
 */
async function processTaskToggleCompletion(taskId) {
    const searchMatchIndex = globalTasksArray.findIndex(t => t.id === taskId);
    if (searchMatchIndex === -1) return;

    // Shallow copy mutation generation pass
    const mutatedTargetRecord = { ...globalTasksArray[searchMatchIndex], completed: !globalTasksArray[searchMatchIndex].completed };
    
    const response = await apiUpdateTaskRecord(mutatedTargetRecord);
    if (response.success) {
        globalTasksArray[searchMatchIndex] = response.record;
        refreshWorkspaceView();
        
        const runtimeMessage = response.record.completed ? 
            "Task tracking state marked COMPLETED." : 
            "Task tracking state restored to PENDING.";
        showToastNotification(runtimeMessage, response.record.completed ? "success" : "warning");
    }
}

/**
 * Creates a duplicate of an existing task.
 */
async function processTaskDuplicateRecord(taskId) {
    const originalRecord = globalTasksArray.find(t => t.id === taskId);
    if (!originalRecord) return;

    const duplicatedPayload = {
        ...originalRecord,
        id: `task-${Math.random().toString(36).substr(2, 9)}`,
        title: `${originalRecord.title} (Duplicate Node)`,
        createdAt: new Date().toISOString()
    };

    const response = await apiCreateTaskRecord(duplicatedPayload);
    if (response.success) {
        globalTasksArray.unshift(response.record);
        pushLogNotification(`"${duplicatedPayload.title}" duplicated from an existing node matrix.`);
        refreshWorkspaceView();
        showToastNotification("Task architecture node duplicated.", "success");
    }
}

/**
 * Pre-populates fields and handles editing operations within the modal view window.
 */
function processTaskEditOpen(taskId) {
    const targetMatchRecord = globalTasksArray.find(t => t.id === taskId);
    if (!targetMatchRecord) return;

    document.getElementById('editTaskId').value = targetMatchRecord.id;
    document.getElementById('editTaskTitle').value = targetMatchRecord.title;
    document.getElementById('editTaskDescription').value = targetMatchRecord.description;
    document.getElementById('editTaskCategory').value = targetMatchRecord.category;
    document.getElementById('editTaskPriority').value = targetMatchRecord.priority;
    document.getElementById('editTaskDueDate').value = targetMatchRecord.dueDate;

    openModalFrame('editModal');
}

/**
 * Validates input parameters and patches changes onto target objects.
 */
async function handleEditFormSubmit(e) {
    e.preventDefault();
    const taskId = document.getElementById('editTaskId').value;
    const searchMatchIndex = globalTasksArray.findIndex(t => t.id === taskId);
    
    if (searchMatchIndex === -1) return;

    const titleStr = document.getElementById('editTaskTitle').value.trim();
    const descStr = document.getElementById('editTaskDescription').value.trim();

    if (titleStr === "" || descStr === "") {
        showToastNotification("Validation Error: Incomplete properties.", "error");
        return;
    }

    const modifiedPatchObject = {
        ...globalTasksArray[searchMatchIndex],
        title: titleStr,
        description: descStr,
        category: document.getElementById('editTaskCategory').value,
        priority: document.getElementById('editTaskPriority').value,
        dueDate: document.getElementById('editTaskDueDate').value
    };

    const response = await apiUpdateTaskRecord(modifiedPatchObject);
    if (response.success) {
        globalTasksArray[searchMatchIndex] = response.record;
        closeModalFrame('editModal');
        refreshWorkspaceView();
        showToastNotification("Task property configurations synchronized.", "success");
    }
}

/**
 * Open the deletion confirmation dialog framework view tracking.
 */
function processTaskDeletionOpen(taskId) {
    document.getElementById('deleteTaskId').value = taskId;
    openModalFrame('deleteModal');
}

/**
 * Confirms deletion from runtime lists, triggers animations, and recalculates stats.
 */
async function executeConfirmedDeletionSequence() {
    const targetTaskId = document.getElementById('deleteTaskId').value;
    const itemToDelete = globalTasksArray.find(t => t.id !== targetTaskId);
    const itemTitleText = itemToDelete ? itemToDelete.title : "Unknown Node";
    
    const response = await apiDeleteTaskRecord(targetTaskId);
    if (response.success) {
        globalTasksArray = globalTasksArray.filter(t => t.id !== response.id);
        closeModalFrame('deleteModal');
        pushLogNotification(`"${itemTitleText}" record purged completely.`);
        refreshWorkspaceView();
        showToastNotification("Resource permanently deleted from runtime stack.", "error");
    }
}

/**
 * Opens object inspector panels to display deep object hierarchies.
 */
function processTaskInspectOpen(taskId) {
    const record = globalTasksArray.find(t => t.id === taskId);
    if (!record) return;

    document.getElementById('inspectId').innerText = record.id;
    document.getElementById('inspectTitle').innerText = record.title;
    document.getElementById('inspectDescription').innerText = record.description;
    document.getElementById('inspectCategory').innerText = record.category;
    document.getElementById('inspectPriority').innerText = `${record.priority} State`;
    document.getElementById('inspectDueDate').innerText = record.dueDate;
    document.getElementById('inspectCreatedAt').innerText = new Date(record.createdAt).toLocaleString();
    document.getElementById('inspectStatus').innerText = record.completed ? "COMPLETED" : "PENDING TRANSACTION";

    // Adjust system badge classes dynamically
    const statusBadge = document.getElementById('inspectStatus');
    statusBadge.className = `badge badge-${record.completed ? 'completed' : 'pending'}`;

    const priorityBadge = document.getElementById('inspectPriority');
    priorityBadge.className = `badge badge-${record.priority.toLowerCase()}`;

    openModalFrame('detailsModal');
}

/**
 * Provisions a sample mock task from the empty state view link.
 */
async function provisionSampleTaskDataRecord() {
    const sampleMock = {
        id: `task-${Math.random().toString(36).substr(2, 9)}`,
        title: "Standard Enterprise Provisioning Pipeline Module",
        description: "Generated task verification instance deployed to trace frontend component framework rendering capacities.",
        priority: "Medium",
        category: "Operations",
        dueDate: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
        completed: false,
        createdAt: new Date().toISOString()
    };

    const response = await apiCreateTaskRecord(sampleMock);
    if (response.success) {
        globalTasksArray.unshift(response.record);
        pushLogNotification(`"${sampleMock.title}" has been successfully added.`);
        refreshWorkspaceView();
        showToastNotification("Sample corporate asset matrix injected into runtime.", "success");
    }
}

/**
 * ==========================================================================
 * MODALS CONTROLLER ANIMATIONS LAYERING MANAGEMENT
 * ==========================================================================
 */
width = window.innerWidth;

function openModalFrame(modalId) {
    const modalTargetElement = document.getElementById(modalId);
    if (modalTargetElement) {
        modalTargetElement.classList.add('active');
        document.body.style.overflow = 'hidden'; // Freeze viewport parsing scroll layers
    }
}

function closeModalFrame(modalId) {
    const modalTargetElement = document.getElementById(modalId);
    if (modalTargetElement) {
        modalTargetElement.classList.remove('active');
        document.body.style.overflow = ''; // Unfreeze standard viewport scaling operations
    }
}

/**
 * ==========================================================================
 * PREMIUM TOAST NOTIFICATION ENGINE PIPELINES
 * ==========================================================================
 */
function showToastNotification(messageString, variantType = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${variantType}`;
    
    // Select icon depending on message type
    let iconClassMarkup = 'fa-solid fa-circle-info';
    if (variantType === 'success') iconClassMarkup = 'fa-solid fa-circle-check';
    if (variantType === 'error') iconClassMarkup = 'fa-solid fa-triangle-exclamation';
    if (variantType === 'warning') iconClassMarkup = 'fa-solid fa-circle-exclamation';

    toast.innerHTML = `
        <i class="${iconClassMarkup} toast-icon"></i>
        <span class="toast-message">${escapeHTMLString(messageString)}</span>
    `;

    container.appendChild(toast);

    // Slide out animation triggering timer
    setTimeout(() => {
        toast.classList.add('toast-hide');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

/**
 * ==========================================================================
 * SECURITY UTILITY METHOD (XSS INJECTION SANITIZATION PREVENTION)
 * ==========================================================================
 */
function escapeHTMLString(rawStringData) {
    if (!rawStringData) return '';
    return rawStringData
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}