// Variables globales
let notes = [];
let currentPriority = 'medium';
let currentFilter = 'all';
let editingNoteId = null;
let draggedElement = null;

// Elementos del DOM
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const priorityOptions = document.querySelectorAll('.priority-option');
const totalNotesSpan = document.getElementById('totalNotes');
const emptyState = document.getElementById('emptyState');
const editModal = document.getElementById('editModal');
const closeModal = document.getElementById('closeModal');
const cancelEdit = document.getElementById('cancelEdit');
const saveEdit = document.getElementById('saveEdit');
const editTitle = document.getElementById('editTitle');
const editContent = document.getElementById('editContent');

// Inicializar la aplicación
function init() {
    loadNotes();
    renderNotes();
    attachEventListeners();
}

// Cargar notas
function loadNotes() {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
        notes = JSON.parse(savedNotes);
    }
}

// Guardar notas
function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Agregar event listeners
function attachEventListeners() {
    // Botón agregar nota
    addNoteBtn.addEventListener('click', addNote);

    // Búsqueda
    searchInput.addEventListener('input', filterNotes);

    // Filtros de prioridad
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.priority;
            filterNotes();
        });
    });

    // Selector de prioridad al agregar
    priorityOptions.forEach(option => {
        option.addEventListener('click', () => {
            const container = option.parentElement;
            container.querySelectorAll('.priority-option').forEach(opt => {
                opt.classList.remove('active');
            });
            option.classList.add('active');
            currentPriority = option.dataset.priority;
        });
    });

    // Modal
    closeModal.addEventListener('click', closeEditModal);
    cancelEdit.addEventListener('click', closeEditModal);
    saveEdit.addEventListener('click', saveNoteEdit);

    // Cerrar modal al hacer click fuera
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });

    // Enter para agregar nota (solo en el título)
    noteTitle.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addNote();
        }
    });
}

// Agregar nota
function addNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title || !content) {
        alert('Por favor completa el título y contenido de la nota');
        return;
    }

    const newNote = {
        id: Date.now(),
        title: title,
        content: content,
        priority: currentPriority,
        date: new Date().toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        })
    };

    notes.unshift(newNote);
    saveNotes();
    renderNotes();

    // Limpiar formulario
    noteTitle.value = '';
    noteContent.value = '';
    noteTitle.focus();

    // Animación de éxito
    addNoteBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        addNoteBtn.style.transform = 'scale(1)';
    }, 100);
}

// Renderizar notas
function renderNotes() {
    const searchTerm = searchInput.value.toLowerCase();
    
    let filteredNotes = notes.filter(note => {
        const matchesSearch = note.title.toLowerCase().includes(searchTerm) || 
                            note.content.toLowerCase().includes(searchTerm);
        const matchesPriority = currentFilter === 'all' || note.priority === currentFilter;
        return matchesSearch && matchesPriority;
    });

    notesContainer.innerHTML = '';

    if (filteredNotes.length === 0) {
        emptyState.classList.add('show');
        notesContainer.style.display = 'none';
    } else {
        emptyState.classList.remove('show');
        notesContainer.style.display = 'grid';

        filteredNotes.forEach(note => {
            const noteCard = createNoteCard(note);
            notesContainer.appendChild(noteCard);
        });
    }

    updateStats();
}

// Crear tarjeta de nota
function createNoteCard(note) {
    const card = document.createElement('div');
    card.className = `note-card priority-${note.priority}`;
    card.draggable = true;
    card.dataset.id = note.id;

    card.innerHTML = `
        <div class="note-header">
            <h3 class="note-title">${escapeHtml(note.title)}</h3>
            <span class="note-priority ${note.priority}">
                ${getPriorityLabel(note.priority)}
            </span>
        </div>
        <p class="note-content">${escapeHtml(note.content)}</p>
        <div class="note-footer">
            <span class="note-date">${note.date}</span>
            <div class="note-actions">
                <button class="action-btn edit" onclick="editNote(${note.id})">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M11.5 2L14 4.5L5 13.5L2 14L2.5 11L11.5 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <button class="action-btn delete" onclick="deleteNote(${note.id})">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 4H13M5 4V3C5 2.44772 5.44772 2 6 2H10C10.5523 2 11 2.44772 11 3V4M6 7V11M10 7V11M4 4H12V13C12 13.5523 11.5523 14 11 14H5C4.44772 14 4 13.5523 4 13V4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
        </div>
    `;

    // Drag and drop
    card.addEventListener('dragstart', handleDragStart);
    card.addEventListener('dragend', handleDragEnd);
    card.addEventListener('dragover', handleDragOver);
    card.addEventListener('drop', handleDrop);
    card.addEventListener('dragenter', handleDragEnter);
    card.addEventListener('dragleave', handleDragLeave);

    return card;
}

// Drag and Drop handlers
function handleDragStart(e) {
    draggedElement = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    document.querySelectorAll('.note-card').forEach(card => {
        card.classList.remove('drag-over');
    });
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDragEnter(e) {
    if (this !== draggedElement) {
        this.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }

    if (draggedElement !== this) {
        const draggedId = parseInt(draggedElement.dataset.id);
        const targetId = parseInt(this.dataset.id);

        const draggedIndex = notes.findIndex(n => n.id === draggedId);
        const targetIndex = notes.findIndex(n => n.id === targetId);

        const [draggedNote] = notes.splice(draggedIndex, 1);
        notes.splice(targetIndex, 0, draggedNote);

        saveNotes();
        renderNotes();
    }

    return false;
}

// Editar nota
function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    editingNoteId = id;
    editTitle.value = note.title;
    editContent.value = note.content;

    // Establecer prioridad activa en el modal
    const modalPriorityOptions = editModal.querySelectorAll('.priority-option');
    modalPriorityOptions.forEach(option => {
        option.classList.remove('active');
        if (option.dataset.priority === note.priority) {
            option.classList.add('active');
        }

        // Event listener para cambiar prioridad en modal
        option.onclick = function() {
            modalPriorityOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        };
    });

    editModal.classList.add('show');
    editTitle.focus();
}

// Guardar edición de nota
function saveNoteEdit() {
    if (editingNoteId === null) return;

    const title = editTitle.value.trim();
    const content = editContent.value.trim();

    if (!title || !content) {
        alert('Por favor completa el título y contenido de la nota');
        return;
    }

    const activeOption = editModal.querySelector('.priority-option.active');
    const priority = activeOption ? activeOption.dataset.priority : 'medium';

    const noteIndex = notes.findIndex(n => n.id === editingNoteId);
    if (noteIndex !== -1) {
        notes[noteIndex].title = title;
        notes[noteIndex].content = content;
        notes[noteIndex].priority = priority;
        saveNotes();
        renderNotes();
    }

    closeEditModal();
}

// Cerrar modal de edición
function closeEditModal() {
    editModal.classList.remove('show');
    editingNoteId = null;
    editTitle.value = '';
    editContent.value = '';
}

// Eliminar nota
function deleteNote(id) {
    if (confirm('¿Estás seguro de que deseas eliminar esta nota?')) {
        notes = notes.filter(n => n.id !== id);
        saveNotes();
        renderNotes();
    }
}

// Filtrar notas
function filterNotes() {
    renderNotes();
}

// Actualizar estadísticas
function updateStats() {
    totalNotesSpan.textContent = notes.length;
}

// Obtener etiqueta de prioridad
function getPriorityLabel(priority) {
    const labels = {
        high: 'Alta',
        medium: 'Media',
        low: 'Baja'
    };
    return labels[priority] || priority;
}

// Escapar HTML para prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);