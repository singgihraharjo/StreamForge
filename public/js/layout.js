/**
 * STUDIO LAYOUT MANAGER
 * Handles Drag & Drop reordering of dock panels and Resizing.
 */

document.addEventListener('DOMContentLoaded', () => {

    const container = document.getElementById('dockContainer');
    let panels = document.querySelectorAll('.dock-panel');
    let dragSrcEl = null;

    function handleDragStart(e) {
        this.style.opacity = '0.4';
        dragSrcEl = this;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', this.id); // Valid data
        this.classList.add('dragging');
    }

    function handleDragOver(e) {
        if (e.preventDefault) {
            e.preventDefault(); // Necessary. Allows us to drop.
        }
        e.dataTransfer.dropEffect = 'move';
        return false;
    }

    function handleDragEnter(e) {
        this.classList.add('drag-over');
    }

    function handleDragLeave(e) {
        this.classList.remove('drag-over');
    }

    function handleDrop(e) {
        if (e.stopPropagation) {
            e.stopPropagation(); // stops the browser from redirecting.
        }

        // Don't do anything if dropping the same column we're dragging.
        if (dragSrcEl !== this) {
            // Swap DOM Nodes instead of innerHTML to preserve Event Listeners!
            // Strategy: Insert dragSrcEl before this, or vice versa?
            // Simple swap:
            const parent = this.parentNode;
            const nextSibling = this.nextSibling === dragSrcEl ? this : this.nextSibling;

            // If dragging from left to right vs right to left
            // Getting index
            const allArr = Array.from(parent.children).filter(n => n.nodeType === 1);
            const srcIdx = allArr.indexOf(dragSrcEl);
            const targetIdx = allArr.indexOf(this);

            if (srcIdx < targetIdx) {
                parent.insertBefore(dragSrcEl, this.nextSibling);
            } else {
                parent.insertBefore(dragSrcEl, this);
            }
        }
        return false;
    }

    function handleDragEnd(e) {
        this.style.opacity = '1';
        this.classList.remove('dragging');
        panels.forEach(function (item) {
            item.classList.remove('drag-over');
        });
    }

    // Attach events
    panels.forEach(function (item) {
        item.addEventListener('dragstart', handleDragStart, false);
        item.addEventListener('dragenter', handleDragEnter, false);
        item.addEventListener('dragover', handleDragOver, false);
        item.addEventListener('dragleave', handleDragLeave, false);
        item.addEventListener('drop', handleDrop, false);
        item.addEventListener('dragend', handleDragEnd, false);
    });

});
