document.addEventListener('DOMContentLoaded', () => {
    const scrapbookPage = document.getElementById('scrapbook-page');
    let activeItem = null;
    let offsetX = 0;
    let offsetY = 0;

    scrapbookPage.addEventListener('mousedown', (e) => {
        // Cek apakah yang diklik adalah .scrapbook-item atau di dalamnya
        const item = e.target.closest('.scrapbook-item');
        if (item) {
            activeItem = item;
            // Menjadikan item yang diklik paling depan
            const allItems = document.querySelectorAll('.scrapbook-item');
            allItems.forEach(i => i.style.zIndex = '10'); // Reset z-index
            activeItem.style.zIndex = '99'; // Item aktif paling atas

            offsetX = e.clientX - activeItem.getBoundingClientRect().left;
            offsetY = e.clientY - activeItem.getBoundingClientRect().top;
        }
    });

    scrapbookPage.addEventListener('mousemove', (e) => {
        if (activeItem) {
            e.preventDefault();
            let newX = e.clientX - offsetX - scrapbookPage.getBoundingClientRect().left;
            let newY = e.clientY - offsetY - scrapbookPage.getBoundingClientRect().top;

            // Batasi agar tidak keluar dari halaman
            newX = Math.max(0, Math.min(newX, scrapbookPage.offsetWidth - activeItem.offsetWidth));
            newY = Math.max(0, Math.min(newY, scrapbookPage.offsetHeight - activeItem.offsetHeight));

            activeItem.style.left = `${newX}px`;
            activeItem.style.top = `${newY}px`;
        }
    });

    function stopDragging() {
        if (activeItem) {
            activeItem = null;
        }
    }

    scrapbookPage.addEventListener('mouseup', stopDragging);
    scrapbookPage.addEventListener('mouseleave', stopDragging);
});