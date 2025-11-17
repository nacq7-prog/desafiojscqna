const outputAstro = () => document.getElementById('resultado_output');

function clasificarBrillo() {
    const m = parseFloat(document.getElementById('m').value);
    let clasificacion = "No clasificado";
    let plus = "";

    if (isNaN(m)) {
        outputAstro().innerHTML = "<p style='color:red;'>Error: Ingrese un número válido.</p>";
        return;
    }

    if (m < 0) {
        clasificacion = "Extremadamente Brillante";
    } else if (m <= 1.5) {
        clasificacion = "Muy Brillante";
    } else if (m <= 3.5) {
        clasificacion = "Brillante";
    } else if (m <= 6.5) {
        clasificacion = "Débil";
    } else {
        clasificacion = "No Visible a simple vista";
    }

    plus = (m > 6.5) ? 
        "<p class='plus'>PLUS: Necesita telescopio o binoculares.</p>" :
        "<p class='plus'>PLUS: Visible sin ayuda óptica.</p>";

    outputAstro().innerHTML = `
        <h3> Brillo Estelar (IF)</h3>
        <p>Magnitud ingresada: ${m.toFixed(2)}</p>
        <p>Clasificación Base: <strong>${clasificacion}</strong></p>
        ${plus}
    `;
}

function registrarDistancias() {
    const num = parseInt(prompt("Ingrese el NÚMERO de distancias a registrar:"));
    if (isNaN(num) || num <= 0) {
        outputAstro().innerHTML = "<p style='color:red;'>Número de registros inválido.</p>";
        return;
    }

    let suma = 0;
    let distancias = [];
    let minD = Infinity; 
    let maxD = -Infinity; 


    for (let i = 0; i < num; i++) {
        let d = parseFloat(prompt(`Distancia ${i + 1} (millones de km):`));
        if (isNaN(d) || d < 0) d = 0;

        distancias.push(d);
        suma += d;
        
        if (d < minD) minD = d;
        if (d > maxD) maxD = d;
    }

    const promedio = suma / num;

    outputAstro().innerHTML = `
        <h3>Registro de Distancias (FOR)</h3>
        <p>Registros tomados: ${num}</p>
        <p>Promedio de Distancia (Base): <strong>${promedio.toFixed(2)} millones de km</strong></p>
        <hr>
        <p class='plus'>PLUS: Valores Extremos - Mínima: ${minD.toFixed(2)} | Máxima: ${maxD.toFixed(2)} millones de km</p>
    `;
}

function contarCraters() {
    let diametro = -1;
    let grandes = 0;
    let gigantes = 0;
    
    while (diametro !== 0) {
        diametro = parseFloat(prompt("Ingrese diámetro del cráter en km (0 para terminar):"));

        if (isNaN(diametro) || diametro < 0) continue;

        if (diametro > 50) {
            grandes++;
            if (diametro > 200) {
                gigantes++;
            }
        }
    }

    outputAstro().innerHTML = `
        <h3> Conteo de Cráteres (WHILE)</h3>
        <p>Cráteres Grandes (> 50 km) (Base): <strong>${grandes}</strong></p>
        <hr>
        <p class='plus'>PLUS: Cráteres Gigantes (> 200 km): ${gigantes}</p>
    `;
}

function identificarCuerpo() {
    const input = document.getElementById('cod_astro').value.toUpperCase();
    let nombre = "No identificado";

    switch (input) {
        case '1':
        case 'E': 
            nombre = "Estrella";
            break;
        case '2':
        case 'P':
            nombre = "Planeta";
            break;
        case '3':
        case 'C':
            nombre = "Cometa";
            break;
        case '4':
        case 'A':
            nombre = "Asteroide";
            break;
        case '5':
        case 'G':
            nombre = "Galaxia";
            break;
        default:
            nombre = "Código/Letra NO VÁLIDO. Ingrese 1-5 o E, P, C, A, G.";
    }

    outputAstro().innerHTML = `
        <h3> Identificación de Cuerpo (SWITCH)</h3>
        <p>Entrada: ${input}</p>
        <p>Cuerpo Celeste: <strong>${nombre}</strong></p>
    `;
}

function registroNivelesLuz() {
    let continuar = 'si';
    let mediciones = [];
    let contadorNocheProfunda = 0;

    do {
        const inputLux = prompt("Ingrese nivel de luz (lux) o escriba 'no' para finalizar:");
        
        if (inputLux && inputLux.toLowerCase() === 'no') {
            continuar = 'no';
            break; 
        }

        const lux = parseFloat(inputLux);

        if (isNaN(lux) || lux < 0) continue;

        mediciones.push(lux);

        if (lux < 5) { 
            contadorNocheProfunda++;
        }
        
    } while (continuar !== 'no');

    let promedio = 0;
    if (mediciones.length > 0) {
        const suma = mediciones.reduce((acc, current) => acc + current, 0);
        promedio = suma / mediciones.length;
    }

    outputAstro().innerHTML = `
        <h3> Monitoreo de Lux (DO WHILE)</h3>
        <p>Total de Registros: ${mediciones.length}</p>
        <p>Veces con 'Noche Profunda' (< 5 lux): <strong>${contadorNocheProfunda}</strong></p>
        <hr>
        <p class='plus'>PLUS: Promedio de Lux Registrado: ${promedio.toFixed(2)}</p>
    `;
}