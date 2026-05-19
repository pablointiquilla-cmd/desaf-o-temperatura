// Asignación del evento al botón de cálculo cuando el DOM esté listo
document.getElementById('btnCalcular').addEventListener('click', function() {
    
    // Captura estricta de datos mediante document.getElementById().value
    const t0Input = document.getElementById('tempInicial').value;
    const tsInput = document.getElementById('tempEntorno').value;
    const kInput = document.getElementById('constanteK').value;
    const tInput = document.getElementById('tiempo').value;

    // Validación básica para asegurar que todos los campos tengan valores
    if (t0Input === "" || tsInput === "" || kInput === "" || tInput === "") {
        alert("Por favor, complete todos los campos del formulario.");
        return;
    }

    // Conversión de los valores capturados a números de punto flotante
    const T0 = parseFloat(t0Input);
    const Ts = parseFloat(tsInput);
    const k = parseFloat(kInput);
    const t = parseFloat(tInput);

    // Aplicación de la fórmula física: T = Ts + (T0 - Ts) * e^(-k * t)
    const tempFinalExacta = Ts + (T0 - Ts) * Math.exp(-k * t);

    // Redondeo del resultado final al entero más cercano
    const tempFinalRedondeada = Math.round(tempFinalExacta);

    // Renderizado dinámico de la respuesta en la interfaz
    document.getElementById('tempFinal').innerText = tempFinalRedondeada;
    
    // Mostrar el contenedor de resultados removiendo la clase 'hidden'
    document.getElementById('resultadoContainer').classList.remove('hidden');
});