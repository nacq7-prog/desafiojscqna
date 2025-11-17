const outputAmbiente = () => document.getElementById('resultado_output');

function clasificarAQI() {
    const aqi = parseInt(document.getElementById('aqi').value);
    let clasificacion = "Fuera de Rango";
    let accionRecomendada = "Verifique el valor ingresado."; 
    let color = "gray";

    if (isNaN(aqi) || aqi < 0) {
        outputAmbiente().innerHTML = "<p style='color:red;'>Error: Ingrese un valor AQI válido.</p>";
        return;
    }
    if (aqi <= 50) {
        clasificacion = "Bueno";
        color = "green";
        accionRecomendada = "Disfrute de actividades al aire libre.";
    } else if (aqi <= 100) {
        clasificacion = "Moderado";
        color = "gold";
        accionRecomendada = "Grupos sensibles deben limitar el esfuerzo prolongado.";
    } else if (aqi <= 150) {
        clasificacion = "Dañino para Grupos Sensibles";
        color = "orange";
        accionRecomendada = "Evite el esfuerzo físico. Personas sensibles en interiores.";
    } else if (aqi <= 200) {
        clasificacion = "Dañino";
        color = "red";
        accionRecomendada = "Evite toda actividad al aire libre.";
    } else {
        clasificacion = "Muy Dañino o Peligroso";
        color = "purple";
        accionRecomendada = "Permanecer en interiores y limitar la actividad al mínimo.";
    }

    outputAmbiente().innerHTML = `
        <h3>Calidad del Aire (IF)</h3>
        <p>Valor AQI: ${aqi}</p>
        <p>Clasificación (Base): <strong style="color:${color};">${clasificacion}</strong></p>
        <hr>
        <p class='plus'>PLUS: Acción Recomendada - ${accionRecomendada}</p>
    `;
}
function registrarRuido() {
    const num = parseInt(prompt("Ingrese el NÚMERO de mediciones a registrar:"));
    if (isNaN(num) || num <= 0) {
        outputAmbiente().innerHTML = "<p style='color:red;'>Número de registros inválido.</p>";
        return;
    }

    let suma = 0;
    let altoRiesgo = 0;
    const umbralRiesgo = 70; 

    for (let i = 0; i < num; i++) {
        let db = parseFloat(prompt(`Nivel de ruido ${i + 1} (dB):`));
        if (isNaN(db) || db < 0 || db > 140) db = 0;

        suma += db;
        
        if (db > umbralRiesgo) {
            altoRiesgo++;
        }
    }
    const promedio = suma / num;

    outputAmbiente().innerHTML = `
        <h3> Registro de Ruido (FOR)</h3>
        <p>Total de Registros: ${num}</p>
        <p>Promedio de Ruido (Base): <strong>${promedio.toFixed(1)} dB</strong></p>
        <hr>
        <p class='plus'>PLUS: Registros sobre ${umbralRiesgo} dB (Alto Riesgo): ${altoRiesgo}</p>
    `;
}

function contarFocosCalor() {
    let temp = -1;
    let focos = 0;
    let tempMaximaFoco = 0; 
    const umbral = 45; 
    
    while (temp !== 0) {
        temp = parseFloat(prompt("Ingrese temperatura en °C (0 para terminar):"));

        if (isNaN(temp) || temp < 0) continue;

        if (temp !== 0) {
            if (temp > umbral) {
                focos++; 
                
                if (temp > tempMaximaFoco) {
                    tempMaximaFoco = temp;
                }
            }
        }
    }

    outputAmbiente().innerHTML = `
        <h3>Conteo de Focos de Calor (WHILE)</h3>
        <p>Total Focos de Calor (> ${umbral}°C) (Base): <strong>${focos}</strong></p>
        <hr>
        <p class='plus'>PLUS: Temperatura Máxima del Foco: ${tempMaximaFoco.toFixed(1)} °C</p>
    `;
}

function clasificarResiduo() {
    const codigo = document.getElementById('cod_res').value;
    let tipo = "Tipo No Clasificado";

    switch (codigo) {
        case '1':
            tipo = "Orgánico";
            break;
        case '2':
            tipo = "Plástico";
            break;
        case '3':
            tipo = "Papel/Cartón";
            break;
        case '4':
            tipo = "Vidrio";
            break;
        case '5': 
            tipo = "Metal"; 
            break;
        default:
            tipo = "Código NO VÁLIDO. Use 1, 2, 3, 4 o 5 (PLUS).";
            break;
    }

    outputAmbiente().innerHTML = `
        <h3>Tipo de Residuo (SWITCH)</h3>
        <p>Código ingresado: ${codigo}</p>
        <p>Tipo de Residuo: <strong>${tipo}</strong></p>
    `;
}

function monitorearRio() {
    let continuar = 'si';
    let totalMediciones = 0; 
    let totalAlertas = 0; 
    const umbral = 3.0; 
    do {
        const inputNivel = prompt("Ingrese nivel del río en metros (m) o escriba 'no' para finalizar:");
        
        if (inputNivel && inputNivel.toLowerCase() === 'no') {
            continuar = 'no';
            break; 
        }

        const nivel = parseFloat(inputNivel);

        if (isNaN(nivel) || nivel < 0) continue;

        totalMediciones++; 
        
        if (nivel > umbral) { 
            totalAlertas++; 
        }
        
    } while (continuar !== 'no');

    outputAmbiente().innerHTML = `
        <h3>Monitoreo del Río (DO WHILE)</h3>
        <p>Veces que se superó el Umbral (${umbral}m) (Base/PLUS): <strong>${totalAlertas}</strong></p>
        <hr>
        <p class='plus'>PLUS: Total de Mediciones Registradas: ${totalMediciones}</p>
    `;
}