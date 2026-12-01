const botones = document.querySelectorAll('.pestanas button');
const paneles = document.querySelectorAll('.panel');

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        botones.forEach(elemento => {
            elemento.classList.remove('activa');
            elemento.setAttribute('aria-pressed', 'false');
        });

        paneles.forEach(panel => {
            panel.hidden = true;
        });

        boton.classList.add('activa');
        boton.setAttribute('aria-pressed', 'true');
        document.getElementById(boton.dataset.panel).hidden = false;
    });
});

const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    document.getElementById('respuesta').textContent =
        'Formulario válido. Esta demostración no envía ni almacena tus datos.';
});
