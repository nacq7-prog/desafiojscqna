const outputSalud = () => document.getElementById('resultado_output');

function clasificarPresion() {
    const sis = parseInt(document.getElementById('sis').value);
    const dia = parseInt(document.getElementById('dia').value);
    let clasificacion = "No clasificada";
    let alertaPlus = "";

    if (isNaN(sis) || isNaN(dia) || sis <= 0 || dia <= 0) {
        outputSalud().innerHTML = "<p style='color:red;'>Error: Ingrese valores válidos.</p>";
        return;
    }

    if (sis >= 140 || dia >= 90) {
        clasificacion = "HTA grado 2";
    } else if (sis >= 130 || dia >= 80) {
        clasificacion = "HTA grado 1";
    } else if (sis >= 120 && dia < 80) {
        clasificacion = "Elevada";
    } else {
        clasificacion = "Normal";
    }

    if (sis >= 180 || dia >= 120) {
        alertaPlus = "<p class='plus' style='color:darkred;'>¡CRISIS HIPERTENSIVA! Requiere atención médica urgente.</p>";
        clasificacion += " (¡RIESGO ALTO!)";
    }

    outputSalud().innerHTML = `
        <h3> Presión Arterial (IF)</h3>
        <p>Presión Sistólica: ${sis} / Diastólica: ${dia}</p>
        <p>Clasificación Base: <strong>${clasificacion}</strong></p>
        ${alertaPlus || "<p class='plus'>PLUS: Sin riesgo de crisis inmediata.</p>"}
    `;
}

function registrarTemperaturas() {
    const num = parseInt(prompt("Ingrese el NÚMERO de pacientes:"));
    if (isNaN(num) || num <= 0) {
        outputSalud().innerHTML = "<p style='color:red;'>Número de pacientes inválido.</p>";
        return;
    }

    let suma = 0;
    let temperaturas = [];
    
    for (let i = 0; i < num; i++) {
        let temp = parseFloat(prompt(`Temperatura del paciente ${i + 1} (°C):`));
        if (isNaN(temp) || temp < 30 || temp > 45) temp = 37.0; 

        temperaturas.push(temp);
        suma += temp;
    }

    const promedio = suma / num;
    
    const maxT = Math.max(...temperaturas);
    const minT = Math.min(...temperaturas);

    outputSalud().innerHTML = `
        <h3>Registro de Temperaturas (FOR)</h3>
        <p>Total de Registros: ${num}</p>
        <p>Promedio (Base): <strong>${promedio.toFixed(1)} °C</strong></p>
        <hr>
        <p class='plus'>PLUS: Temperatura Máxima: ${maxT.toFixed(1)} °C | Mínima: ${minT.toFixed(1)} °C</p>
    `;
}

function contarFiebre() {
    let temp = -1;
    let conFiebre = 0;
    let conHipotermia = 0; 
    
    while (temp !== 0) {
        temp = parseFloat(prompt("Ingrese temperatura en °C (0 para terminar):"));

        if (isNaN(temp) || temp < 0) continue;

        if (temp !== 0) {
            if (temp >= 38.0) {
                conFiebre++;
            } 

            if (temp < 36.0) {
                conHipotermia++;
            }
        }
    }

    outputSalud().innerHTML = `
        <h3> Conteo de Temperaturas (WHILE)</h3>
        <p>Pacientes con Fiebre (≥ 38°C) (Base): <strong>${conFiebre}</strong></p>
        <hr>
        <p class='plus'>PLUS: Pacientes con Hipotermia (< 36°C): ${conHipotermia}</p>
    `;
}

function clasificarTriage() {
    const codigo = document.getElementById('cod_triage').value;
    let categoria = "No válido";
    let descripcion = "Ingrese un código del 1 al 4."; 

    switch (codigo) {
        case '1':
            categoria = "ROJO";
            descripcion = "Atención Inmediata (Emergencia vital).";
            break;
        case '2':
            categoria = "AMARILLO";
            descripcion = "Atención Prioritaria (Urgencia).";
            break;
        case '3':
            categoria = "VERDE";
            descripcion = "Atención Menor (Puede demorar).";
            break;
        case '4':
            categoria = "AZUL";
            descripcion = "No Urgencia (Puede esperar mucho tiempo).";
            break;
        default:
            break;
    }

    outputSalud().innerHTML = `
        <h3>Clasificación de TRIAGE (SWITCH)</h3>
        <p>Código ingresado: ${codigo}</p>
        <p>Categoría (Base): <strong>${categoria}</strong></p>
        <hr>
        <p class='plus'>PLUS: Descripción - ${descripcion}</p>
    `;
}

function medirSaturacion() {
    let continuar = 'si';
    let contadorConsecutivoBajo = 0; 
    const umbralCritico = 90;
    let totalMediciones = 0;

    do {
        const inputSpo2 = prompt("Ingrese SpO2 (%) o escriba 'no' para finalizar:");
        
        if (inputSpo2 && inputSpo2.toLowerCase() === 'no') {
            continuar = 'no';
            break; 
        }

        const spo2 = parseFloat(inputSpo2);

        if (isNaN(spo2) || spo2 < 50 || spo2 > 100) continue;

        totalMediciones++;
        
        if (spo2 < umbralCritico) {
            contadorConsecutivoBajo++; 
        } else {
            contadorConsecutivoBajo = 0;
        }

    } while (continuar !== 'no');

    const alerta = (contadorConsecutivoBajo >= 3) ? 
        `<p class='plus' style='color:darkred;'>ALERTA: Tendencia de 3 o más mediciones consecutivas < ${umbralCritico}%.</p>` :
        `<p class='plus'>Monitoreo estable. Máx. ${contadorConsecutivoBajo} lecturas consecutivas bajo ${umbralCritico}%.</p>`;

    outputSalud().innerHTML = `
        <h3> Monitoreo de SpO2 (DO WHILE)</h3>
        <p>Total de Registros: ${totalMediciones}</p>
        <hr>
        ${alerta}
    `;
}