document.querySelectorAll('.galeria').forEach(galeria => {
    const pista = galeria.querySelector('.galeria-pista');
    const total = pista.children.length;

    const contador = document.createElement('span');
    contador.className = 'galeria-contador';
    galeria.appendChild(contador);

    const actual = () => Math.round(pista.scrollLeft / pista.clientWidth);
    const mostrarNumero = () => contador.textContent = `${actual() + 1} / ${total}`;
    const ir = i => pista.scrollTo({ left: ((i + total) % total) * pista.clientWidth, behavior: 'smooth' });

    galeria.querySelector('.anterior').addEventListener('click', () => ir(actual() - 1));
    galeria.querySelector('.siguiente').addEventListener('click', () => ir(actual() + 1));
    pista.addEventListener('scroll', mostrarNumero);
    mostrarNumero();

    // Pasa sola cada 4 segundos (4000); se detiene con el mouse encima
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(() => {
            if (!galeria.matches(':hover')) ir(actual() + 1);
        }, 4000);
    }
});
