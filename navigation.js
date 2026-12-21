(() => {
    const file = window.location.pathname.split('/').filter(Boolean).pop() || 'index.html';
    const currentSection = file === 'artwork.html'
        ? 'artwork'
        : ['images.html', 'thematic.html', 'portrait.html'].includes(file)
            ? 'photos'
            : file === 'writing.html'
                ? 'journal'
                : file === 'index.html'
                    ? 'home'
                    : '';

    document.body.classList.add(`page-${currentSection || 'other'}`);
    if (currentSection === 'home') return;

    const header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = `
        <div class="site-header-inner">
            <a class="site-brand${currentSection === 'home' ? ' is-current' : ''}" href="index.html"${currentSection === 'home' ? ' aria-current="page"' : ''}>Lucy Haun</a>
            <nav class="site-nav" aria-label="Main navigation">
                <a href="artwork.html"${currentSection === 'artwork' ? ' class="is-current" aria-current="page"' : ''}>Artwork</a>
                <a href="thematic.html"${currentSection === 'photos' ? ` class="is-current" aria-current="${file === 'thematic.html' ? 'page' : 'location'}"` : ''}>Photos</a>
                <a href="writing.html"${currentSection === 'journal' ? ' class="is-current" aria-current="page"' : ''}>Journal</a>
            </nav>
        </div>`;
    document.body.prepend(header);
})();
