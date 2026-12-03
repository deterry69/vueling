if (document.getElementById('vy-newsletter-popup')) {
    console.log('El banner ya está activo en la página.');
} else {
    const estilos = document.createElement('style');
    estilos.id = 'vy-newsletter-styles';
    estilos.textContent = `
    #vy-newsletter-popup {
        position: fixed;
        bottom: 24px;
        right: 24px;
        width: 360px;
        max-width: 90vw;
        background-color: #FFFFFF;
        color: #333333;
        border-radius: 12px;
        border-top: 6px solid #FFCC00;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        font-family: Arial, Helvetica, sans-serif;
        z-index: 99999;
        padding: 24px 20px 20px;
        box-sizing: border-box;

        transform: translateX(450px);
        opacity: 0;
        transition: transform 0.5s ease, opacity 0.5s ease;
    }

    #vy-newsletter-popup.vy-visible {
        transform: translateX(0);
        opacity: 1;
    }

    #vy-newsletter-popup * {
        box-sizing: border-box;
    }

    .vy-close-btn {
        position: absolute;
        top: 10px;
        right: 12px;
        width: 30px;
        height: 30px;
        border: none;
        background: transparent;
        color: #666666;
        font-size: 22px;
        border-radius: 50%;
        cursor: pointer;
    }

    .vy-close-btn:hover {
        background-color: #F2F2F2;
        color: #1A1A1A;
    }

    .vy-badge {
        display: inline-block;
        background-color: #FFF8DB;
        color: #333333;
        font-size: 11px;
        font-weight: bold;
        text-transform: uppercase;
        padding: 4px 10px;
        border-radius: 20px;
        margin-bottom: 10px;
    }

    .vy-title {
        margin: 0 0 8px 0;
        font-size: 21px;
        font-weight: bold;
        color: #1A1A1A;
        text-transform: uppercase;
    }

    .vy-desc {
        margin: 0 0 16px 0;
        font-size: 14px;
        line-height: 1.4;
        color: #4D4D4D;
    }

    .vy-form {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .vy-input {
        width: 100%;
        padding: 11px 14px;
        font-size: 14px;
        color: #333333;
        border: 1px solid #CCCCCC;
        border-radius: 8px;
        outline: none;
    }

    .vy-input:focus {
        border-color: #FFCC00;
    }

    .vy-input.vy-error {
        border-color: #D93025;
        background-color: #FFF8F7;
    }

    .vy-error-msg {
        display: none;
        font-size: 12px;
        color: #D93025;
    }

    .vy-error-msg.vy-show {
        display: block;
    }

    .vy-cta-btn {
        width: 100%;
        padding: 12px 18px;
        background-color: #FFCC00;
        color: #1A1A1A;
        font-size: 14px;
        font-weight: bold;
        text-align: center;
        border: none;
        border-radius: 25px;
        cursor: pointer;
    }

    .vy-cta-btn:hover {
        background-color: #F2C200;
    }
    `;
    document.head.appendChild(estilos);

    const popup = document.createElement('div');
    popup.id = 'vy-newsletter-popup';

    popup.innerHTML = `
    <button type="button" class="vy-close-btn">&times;</button>
    <span class="vy-badge">La News de Vueling</span>
    <h2 class="vy-title">¡Vuela al mejor precio!</h2>
    <p class="vy-desc">
        Apúntate a nuestra newsletter y recibe promociones especiales, propuestas de destinos personalizadas y novedades exclusivas.
    </p>
    <form class="vy-form">
        <input type="text" class="vy-input" placeholder="Tu email (ej. viajero@correo.com)" />
        <span class="vy-error-msg">Por favor, introduce un correo electrónico válido.</span>
        <button type="submit" class="vy-cta-btn">APÚNTATE AHORA</button>
    </form>
    `;
    document.body.appendChild(popup);

    const btnCerrar = popup.querySelector('.vy-close-btn');
    const formulario = popup.querySelector('.vy-form');
    const inputEmail = popup.querySelector('.vy-input');
    const mensajeError = popup.querySelector('.vy-error-msg');
    const urlDestino = 'https://www.vueling.com/es/servicios-vueling/mas-servicios-vueling/newsletter-vuela';

    btnCerrar.addEventListener('click', function () {
        popup.classList.remove('vy-visible');
        setTimeout(function () {
            popup.remove();
        }, 500);
    });

    inputEmail.addEventListener('input', function () {
        inputEmail.classList.remove('vy-error');
        mensajeError.classList.remove('vy-show');
    });

    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault();
        const email = inputEmail.value.trim();

        if (email === '' || !email.includes('@') || !email.includes('.')) {
            inputEmail.classList.add('vy-error');
            mensajeError.classList.add('vy-show');
            return;
        }

        window.location.href = urlDestino;
    });

    setTimeout(function () {
        popup.classList.add('vy-visible');
    }, 3000);
}
