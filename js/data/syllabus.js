// Temario: unidades -> apartados -> subapartados (desplegables).
// Contenido redactado a partir de los apuntes del módulo (UD5 · Materiales utilizados en prótesis).
export const UNITS = [
  { id: 'u1', icon: '🌡️', title: 'Propiedades de los materiales', color: '#0ea5c6',
    apartados: [
      { id: 'a1', title: 'Propiedades térmicas y ópticas (color)', subs: [
        { t: 'Propiedades térmicas', html: `
<p>Las <mark>propiedades térmicas</mark> se relacionan con la conductividad térmica, el calor específico, el calor de fusión y el coeficiente de expansión.</p>
<table><tr><th>Propiedad</th><th>Definición</th><th>Dato clave</th></tr>
<tr><td><b>Conductividad térmica</b></td><td>Capacidad de conducir el calor</td><td>Unidades: cal/s/cm² (ºC/cm)</td></tr>
<tr><td><b>Calor específico</b></td><td>Calor necesario para elevar 1 ºC la temperatura de la unidad de masa</td><td>Sustancia patrón: el agua</td></tr>
<tr><td><b>Calor de fusión (L)</b></td><td>Calor (cal o J) necesario para pasar 1 g de sólido a líquido a la temperatura de fusión</td><td><span class="formula">L = Q / m</span></td></tr>
<tr><td><b>Coeficiente de expansión térmica (CET)</b></td><td>Aumento en longitud de un cuerpo por cada grado Celsius de aumento de temperatura</td><td>Se expresa en ºC</td></tr></table>` },
        { t: 'Propiedades ópticas: el color y sus dimensiones', html: `
<p>El <mark>color</mark> es una cualidad en la que influyen factores ambientales e individuales que el facultativo debe conocer. La valoración ocular puede inducir <b>error de apreciación</b> si la iluminación y las técnicas de observación no son correctas.</p>
<div class="flow"><span>Matiz (tinte / tono)</span><span>Valor (brillo / luminosidad)</span><span>Intensidad (saturación)</span></div>
<ul>
<li><b>Matiz, tinte o tono:</b> hace referencia a los distintos colores del arco iris.</li>
<li><b>Valor, brillo o luminosidad:</b> cualidad por la que un color claro se diferencia de uno oscuro. <mark>Es la única dimensión que puede existir aislada.</mark></li>
<li><b>Intensidad o saturación:</b> cualidad por la que se distingue un color fuerte de uno débil. Viene dictada por la <b>dentina</b> y está influida por la translucidez y el espesor del esmalte.</li></ul>` },
        { t: 'Guías de color e instrumentos electrónicos', html: `
<p>Los materiales dentales actuales imitan la estética natural del diente siempre que se acierte con la tonalidad. El facultativo usa una <b>guía de color</b>: instrumento que permite obtener el color requerido mediante comparación visual directa con dientes artificiales colocados en un soporte. <b>Problema:</b> las guías no están del todo estandarizadas.</p>
<table><tr><th>Guía</th><th>Tonalidades</th><th>Luminosidad</th></tr>
<tr><td><b>VITA Classical</b></td><td>Grupos A (rojizo-marronáceo), B (rojizo-amarillento), C (grisáceo), D (rojizo-gris)</td><td>1 a 4</td></tr>
<tr><td><b>Chromascop</b></td><td>100, 200, 300, 400 y 500</td><td>10 a 40</td></tr></table>
<h4>Toma de color con instrumentos electrónicos</h4>
<p><b>Ventaja:</b> eliminan la subjetividad; son más precisos y repetibles. <b>Desventaja:</b> el coste.</p>
<ul><li><b>Espectrofotómetro dental:</b> hace impactar una luz definida sobre un diente; mide la calidad y cantidad de luz reflejada y la clasifica en un grupo de colores.</li>
<li><b>Colorímetro:</b> terminal con fuente de luz y lector con pantalla digital, conectado a una unidad central con impresora térmica.</li></ul>
<div class="def"><b>Prescripción:</b> la toma de color la realiza el facultativo en la clínica y en la hoja de prescripción protésica debe constar el color o colores elegidos y dónde va cada uno.</div>` }
      ]},
      { id: 'a2', title: 'Propiedades mecánicas, magnitudes y tipos de materiales', subs: [
        { t: 'Fuerza y tensión', html: `
<p>Las <mark>propiedades mecánicas</mark> indican cómo se comportan los materiales ante la aplicación de fuerzas. Interesan: fuerza, tensión, ductilidad, maleabilidad, resiliencia, resistencia, lixiviación y viscosidad.</p>
<div class="def"><b>Fuerza:</b> tracción que un cuerpo profesa sobre otro. Si el cuerpo está en reposo provoca una deformación. Magnitud, punto de aplicación y dirección definen el concepto de fuerza.</div>
<div class="def"><b>Tensión:</b> reacción interna a la fuerza externa; igual en intensidad y de sentido opuesto. Se expresa en pascales: <span class="formula">T = fuerza / superficie → Pa = N/m²</span></div>
<table><tr><th>Tipo de tensión</th><th>Cuándo se produce</th></tr>
<tr><td><b>Tracción</b></td><td>Dos fuerzas sobre la misma recta con sentidos que tienden a separar una de otra</td></tr>
<tr><td><b>Compresión</b></td><td>Dos fuerzas sobre la misma recta con sentidos que tienden a aproximar una a otra</td></tr>
<tr><td><b>Corte</b></td><td>Dos fuerzas con sentidos que tienden a acercarse pero que no actúan sobre la misma recta</td></tr></table>` },
        { t: 'Ductilidad, maleabilidad, resiliencia, dureza y fatiga', html: `
<ul>
<li><b>Ductilidad:</b> capacidad de estirarse en forma de alambre bajo tracción; deformación permanente. Un material dúctil puede doblarse o estirarse mucho sin romperse.</li>
<li><b>Maleabilidad:</b> capacidad de someterse a fuerzas compresivas sin fracturarse; se aplica a metales que pueden batirse y extenderse en planchas o láminas.</li>
<li><b>Resiliencia:</b> resistencia a la deformación permanente; cantidad de energía necesaria para deformar el material hasta el límite proporcional.</li>
<li><b>Resistencia al impacto:</b> energía requerida para fracturar un material bajo una fuerza de impacto o dinámica.</li>
<li><b>Dureza:</b> resistencia a una indentación o penetración permanente con un material duro.</li>
<li><b>Fatiga:</b> tensiones intermitentes durante mucho tiempo → microgrietas → si se propagan, fractura. La <b>resistencia a la fatiga</b> es la tensión a la que cede un material por una carga repetida.</li>
<li><b>Lixiviación:</b> pérdida de componentes del material en los líquidos orales por difusión; importante si lo lixiviado es tóxico o irritante.</li></ul>` },
        { t: 'Propiedades reológicas y viscosidad', html: `
<p>Las <mark>propiedades reológicas</mark> se refieren a la relación entre esfuerzo y deformación de los materiales capaces de fluir. Un líquido en reposo no puede soportar tensiones, pero la mayor parte resiste la fuerza que actúa sobre ellos. Esa resistencia es la <b>viscosidad</b> y se debe a fuerzas de fricción interna del líquido.</p>` },
        { t: 'Magnitudes y unidades fundamentales (SI)', html: `
<p>Las unidades básicas empleadas en el estudio de los materiales dentales se clasifican en <b>fundamentales</b> (elegidas libremente para medir las magnitudes fundamentales) y <b>derivadas</b> (normalmente múltiplos o submúltiplos, para facilitar la medida). Ambas se basan en el <mark>Sistema Internacional de unidades (SI)</mark>.</p>
<div class="flow"><span>segundo</span><span>metro</span><span>amperio</span><span>grado Kelvin</span><span>candela</span><span>kilogramo</span><span>mol</span></div>
<p>El SI define <b>siete</b> magnitudes fundamentales.</p>` }
      ]}
    ]},
  { id: 'u2', icon: '⚙️', title: 'Metales y aleaciones', color: '#5b6cf0',
    apartados: [
      { id: 'a3', title: 'Aleaciones dentales: propiedades y clasificación', subs: [
        { t: 'Materiales directos e indirectos y concepto de aleación', html: `
<p>Los materiales pueden ser <b>directos</b> (los aplica el facultativo directamente en la boca) o <b>indirectos</b> (se fabrican fuera de la boca, aunque pueden requerir alguna prueba intraoral): coronas, puentes, onlays, inlays, estructuras removibles o implantes. Se forman con <b>aleaciones metálicas, cerámicas, resinas</b>, etc.</p>
<div class="def"><b>Aleación:</b> mezcla de dos o más metales, o de un metal con no metales. En odontología no suelen usarse metales solos sino aleaciones, que contienen al menos cuatro metales y a menudo seis o más. Se usan en inlays, onlays, coronas, estructuras parciales removibles e implantes.</div>
<p>La historia de las aleaciones dentales ha estado determinada por tres factores: <b>1)</b> el económico (regulación del precio del oro en 1969 y flujo del precio del paladio, 1995-2001); <b>2)</b> la evolución para mejorar las propiedades físicas; <b>3)</b> que sean resistentes a la corrosión y biocompatibles.</p>` },
        { t: 'Propiedades deseables y propiedades físicas clave', html: `
<p><b>Deben tener:</b> biocompatibilidad · tamaño adecuado del grano · adhesión a la porcelana · fácil fundición y vaciado · fáciles de soldar y pulir · baja contracción al solidificar · mínima reactividad con el material del molde · buena resistencia al desgaste · resistencia al estiramiento y a la fuerza · resistencia a las manchas y a la corrosión · color · expansión térmica controlada.</p>
<table><tr><th>Propiedad</th><th>Qué indica</th></tr>
<tr><td><b>Módulo de elasticidad</b></td><td>Rigidez relativa. Debe ser alto para resistir la flexión (metal-cerámica: la flexión puede fracturar la porcelana)</td></tr>
<tr><td><b>Límite proporcional</b></td><td>Máxima fuerza sin deformación permanente. Debe ser alto</td></tr>
<tr><td><b>Porcentaje de elongación</b></td><td>Medida de la ductilidad; a mayor elongación, más cede al pulir o presionar</td></tr>
<tr><td><b>Dureza</b></td><td>A mayor dureza, mayor resistencia al desgaste</td></tr>
<tr><td><b>Resistencia máxima en tensión</b></td><td>Máxima fuerza ante carga tensional o de tracción</td></tr>
<tr><td><b>Tamaño del cristal</b></td><td>Cuanto más pequeño, mejores propiedades físicas</td></tr></table>
<div class="def"><b>Manejabilidad</b> = límite proporcional + porcentaje de elongación. Límite proporcional alto y elongación baja dificultan terminar los bordes y ajustar los ganchos.</div>` },
        { t: 'Clasificación ADA (1984) y aleaciones de alta nobleza', html: `
<p>En 1984 la ADA propuso una clasificación simple basada en el contenido de metal noble: <mark>alta nobleza (HN), noble (N) y predominantemente metal base</mark>.</p>
<p><b>Alta nobleza:</b> metales nobles ≥ 60 % en peso y oro ≥ 40 %. Son las aleaciones de oro para colados reguladas por la especificación nº 5 de la ADA, con 4 tipos:</p>
<table><tr><th>Tipo</th><th>Dureza</th><th>Oro-platino mín.</th><th>Indicación</th></tr>
<tr><td>I</td><td>Blanda</td><td>83 %</td><td>Incrustaciones pequeñas clase III o V, sin choque masticatorio directo</td></tr>
<tr><td>II</td><td>Media</td><td>78 %</td><td>Incrustaciones en operatoria clases I, II, MOD</td></tr>
<tr><td>III</td><td>Dura</td><td>78 %</td><td>Ideal para todos los trabajos de prótesis parcial fija</td></tr>
<tr><td>IV</td><td>Extradura</td><td>75 %</td><td>Aparatos removibles o prótesis fija extensa con gran esfuerzo masticatorio</td></tr></table>
<p><b>Composición aproximada:</b> ~85 % oro, 5-8 % platino, 5-8 % paladio, 2-4 % indio y estaño, < 1 % hierro. Oro y platino son químicamente nobles (no se oxidan); el paladio se oxida mínimamente; el estaño y el indio se oxidan con facilidad y sus <b>óxidos forman la unión química entre porcelana y metal</b>. Platino y paladio elevan la temperatura de fusión y disminuyen el CET hasta valores compatibles con la porcelana.</p>
<ul><li>Son las de <b>mayor densidad</b> → bajo volumen específico → mayor coste por unidad.</li>
<li>Se funden con <b>soplete oxiacetilénico</b> (temperatura de presión 1.066-1.370 ºC).</li>
<li>Susceptibles a deformación: prótesis parciales fijas limitadas a tramos de 3 unidades, coronas individuales o póntico en extensión de extremo libre anterior.</li>
<li>A mayor temperatura de fusión, menor CET.</li>
<li><b>Desventajas:</b> alto coste y color del oro, estéticamente inaceptable en el sector anterior.</li></ul>` },
        { t: 'Aleaciones nobles', html: `
<p>Contenido en metal noble <mark>igual o superior al 25 %</mark>, con base plata-paladio-platino (algunas con oro). Cuatro clases: <b>Au-Cu-Ag-Pd</b>, <b>Au-Ag-Pd-In</b>, <b>Pd-Cu-Ga</b> y <b>Ag-Pd</b>.</p>
<ul><li>Las basadas en paladio han sido muy importantes en restauraciones metal-cerámica.</li>
<li>Plata y paladio son relativamente nobles, pero la plata se oxida fácilmente.</li>
<li>Puntos de fusión comparables a los de alta nobleza; propiedades físicas intermedias entre alta nobleza y metal base.</li>
<li>Se trabajan algo mejor que las de Ni-Cr, pero resultan más difíciles de terminar que las de oro-platino-paladio.</li>
<li>Reactividad química elevada: exige técnicas especiales para evitar una oxidación excesiva en la superficie de fijación de la porcelana.</li>
<li>Las que contienen plata pueden decolorar la porcelana (una de sus mayores desventajas).</li>
<li>Se eligen por su relativa economía y sus mejores propiedades mecánicas: prótesis de mucha estética y subestructuras delicadas.</li></ul>` }
      ]},
      { id: 'a4', title: 'Metal base, titanio y seguridad biológica', subs: [
        { t: 'Aleaciones de metal base', html: `
<p>Compuestas de <b>metales no preciosos</b>, salvo el berilio (1-3 %), metal precioso pero no noble, que mejora la exactitud del vaciado. Tres subclases: <mark>níquel-cromo, cobalto-cromo y titanio</mark>. Se añaden boro, carbono, cobre, cerio, galio, silicio, estaño, manganeso, titanio, zirconio, hierro y niobio.</p>
<ul><li>Más usadas en prótesis parcial removible: <b>Ni-Cr-Be y Co-Cr</b> (solidez, resistencia a la corrosión, economía).</li>
<li>Ni-Cr: muy resistente a la corrosión, pero el <b>níquel provoca reacciones alérgicas</b>.</li>
<li>Menor conductividad térmica que alta nobleza (sin diferencia significativa para el paciente).</li>
<li>Se oxidan fácilmente a altas temperaturas y pueden unirse al carbono de ciertos revestimientos → se cuela en <b>revestimientos exentos de carbono, ligados a fosfato</b>.</li>
<li>El <b>berilio</b> en Ni-Cr incrementa la fluidez y controla la oxidación superficial, mejorando la unión a la porcelana.</li>
<li>La porcelana se fija al óxido de los metales base, pero el exceso de óxido facilita su fractura.</li></ul>
<h4>Historia y ventajas del cromo-cobalto</h4>
<p>Haynes obtuvo la patente en <b>1907</b>; Erdle y Prange perfeccionaron materiales y técnicas en <b>1929</b>. Popularidad por baja densidad, bajo costo, alto módulo de elasticidad (rigidez) y resistencia a la pigmentación frente al oro.</p>
<div class="def"><b>Resumen:</b> económicas, gran dureza y rigidez, resistentes a la corrosión; técnica sensible en fundición, adherencia y compatibilidad térmica con la porcelana, decoloración y soldadura. Indicadas en tramos muy largos o si prima la economía. Su dureza dificulta el ajuste oclusal, el pulido, la remoción en boca y la apertura para endodoncia.</div>` },
        { t: 'El titanio', html: `
<p>Muy usado por su gran <b>biocompatibilidad</b> y resistencia a la corrosión. Sirve para coronas, prótesis parciales fijas y removibles. <b>No puede revestirse con porcelana feldespática convencional</b>: se emplean porcelanas aluminosas o de baja fusión.</p>
<p>El titanio comercialmente puro (el más empleado) incorpora mínimas cantidades de nitrógeno, hidrógeno, oxígeno, hierro y carbono. Propiedades: alto punto de fusión, bajo CET, baja densidad, antialérgico, neutralidad gustativa, resistente a la corrosión y baja conductividad térmica.</p>
<table><tr><th>Grado</th><th>Uso</th></tr>
<tr><td>I</td><td>Barras sobre implantes</td></tr>
<tr><td>II</td><td>Fijas con pequeña carga, cofias en coronas individuales y puentes de pequeña extensión mecanizados</td></tr>
<tr><td>IV</td><td>Prótesis parciales removibles sometidas a cargas mayores</td></tr></table>
<p><b>Problemas:</b> se funde a 1.700 ºC (primero vacío, luego gas noble como argón para que no se oxide) y, por su baja densidad, necesita centrífugas más potentes y más cantidad de metal.</p>
<p><b>Procesado:</b> mecanizado (CAD-CAM con electroerosión) o colado a la cera perdida (centrifugado o presión-vacío).</p>` },
        { t: 'Seguridad biológica y corrosión', html: `
<p>El uso de una aleación depende del trabajo protésico y, sobre todo, de su <b>seguridad biológica</b>. El factor más importante es la <mark>corrosión</mark>, que afecta a la estética, la resistencia y la biocompatibilidad.</p>
<ul><li>Toxicidad sistémica, local y carcinogenicidad resultan de elementos liberados en la boca durante la corrosión.</li>
<li>El cepillado puede aumentar la citotoxicidad in vitro (depende del tipo de aleación y del cepillado).</li>
<li><b>Níquel:</b> reacciones alérgicas. <b>Berilio:</b> enfermedad respiratoria crónica por vapores.</li>
<li>Metales liberados de aleaciones nobles y de alta nobleza: decoloración e hiperplasia de la encía adyacente.</li></ul>` }
      ]}
    ]},
  { id: 'u3', icon: '🧪', title: 'Cerámicas y resinas', color: '#e0707a',
    apartados: [
      { id: 'a5', title: 'Cerámicas y clasificación de las resinas', subs: [
        { t: 'Cerámicas dentales', html: `
<p>Productos de naturaleza <b>inorgánica</b>, formados por una <b>matriz vítrea</b> o red de sílice, feldespato potásico, feldespato sódico o ambos (de la que dependen las propiedades ópticas y estéticas), con partículas de minerales cristalizados o <b>fase cristalina</b> (responsable de las propiedades mecánicas).</p>
<p>Son biocompatibles, resistentes a la corrosión, no reaccionan con líquidos ni ácidos y tienen buena resistencia a la flexión y a la fractura. Su principal característica como material restaurador: <mark>naturaleza refractaria y propiedades ópticas (translucidez)</mark>.</p>
<p><b>Clasificaciones:</b> composición química, método de fabricación, temperatura de fusión, microestructura, uso e indicaciones, translucidez, resistencia y abrasividad. Según el <b>método de fabricación</b>: condensadas y sinterizadas, infiltradas, inyectadas y maquinadas (CAD-CAM).</p>` },
        { t: 'Resinas: características y clasificación', html: `
<p>La <b>resina</b> es una secreción orgánica de muchas plantas, sobre todo coníferas, valorada para barnices, adhesivos y aditivos alimenticios.</p>
<p><b>Características necesarias en una resina para prótesis:</b> dimensionalmente estable · elaboración simple · fácil reparación · resistencia oral a las fuerzas masticatorias · impermeabilidad a los líquidos orales · ausencia de olor y sabor · elevada conductividad térmica · no reblandecerse a temperaturas altas.</p>
<table><tr><th>Criterio</th><th>Clasificación</th></tr>
<tr><td>Formato comercial</td><td>Gel (composturas fotopolimerizables), pasta (fotopolimerizable), líquido (vertido auto y termo), polvo-líquido (auto y termo)</td></tr>
<tr><td>Forma de polimerizar</td><td>Fotopolimerizables, termopolimerizables, autopolimerizables</td></tr>
<tr><td>Uso</td><td>Resina de prótesis, composturas…</td></tr>
<tr><td>Contenido en sílice</td><td>Compuestas o composite (con sílice) / no compuestas (sin sílice)</td></tr>
<tr><td>Nuevas resinas</td><td>Inyectadas (Flexite, Valplast; termomoldeables, a la mufla por inyección), por vertido, para microondas</td></tr></table>` },
        { t: 'Indicaciones y normas ADA', html: `
<p><b>Indicaciones en el laboratorio:</b> carillas, incrustaciones, prótesis de resina (p. ej. bases de las prótesis metálicas), ortodoncia removible y prótesis fija provisional.</p>
<p>A las resinas acrílicas les corresponden las <b>normas 12, 13 y 15 de la ADA</b>: bases de dentaduras, reparación de aparatos de resinas y dientes prefabricados de resina acrílica, respectivamente. Se aplican a polímeros sintéticos como el polimetilmetacrilato. La resina de bases (termo y autopolimerizable) es un <b>metacrilato de metilo</b>, un plástico orgánico sintético.</p>
<p><b>Requisitos:</b> de <u>superficie</u> (color, translucidez, facilidad de pulido), de <u>cuerpo</u> (porosidad, sorción acuosa, solubilidad) y <u>mecánicos</u> (resistencia flexural y unión a dientes prefabricados y otras resinas).</p>` }
      ]},
      { id: 'a6', title: 'Polimerización y alteraciones de las resinas', subs: [
        { t: 'Fases y fenómenos de la polimerización', html: `
<p>Las resinas endurecen por <mark>polimerización</mark>. Según <b>Skinner</b> tiene cuatro fases:</p>
<div class="flow"><span>Activación</span><span>Iniciación</span><span>Propagación</span><span>Terminación</span></div>
<p>Se producen tres fenómenos: <b>reacción exotérmica</b> al final del proceso, <b>monómero residual</b> (el que queda por polimerización incompleta) y <b>alteraciones volumétricas</b>.</p>
<p>Las <b>autopolimerizables</b> no alcanzan una polimerización completa: más monómero residual que las termopolimerizables, y por eso son más flexibles y blandas.</p>` },
        { t: 'Alteraciones volumétricas', html: `
<ul><li><b>CET elevado:</b> se dilata y puede desarrollar tensiones internas. La mufla se dilata más rápido que el yeso y puede comprimirlo, aumentando la dimensión vertical de la prótesis → se atornilla la mufla o se colocan bridas.</li>
<li><b>Contracción por polimerización:</b> al polimerizar se contrae.</li>
<li><b>Contracción por enfriamiento:</b> tras polimerizar baja a temperatura ambiente, contrayéndose hasta un 0,4 %.</li>
<li><b>Dilatación por absorción de agua:</b> la porosidad facilita la absorción de agua y provoca una expansión posterior.</li></ul>` },
        { t: 'Porosidad', html: `
<table><tr><th>Tipo</th><th>Cuándo / por qué</th><th>Cómo se evita</th></tr>
<tr><td><b>Por contracción</b></td><td>Durante la polimerización</td><td>Aplicar presión durante la misma, para que los poros se contraigan y se detengan</td></tr>
<tr><td><b>Por gasificación</b></td><td>Presión insuficiente: el monómero residual hierve y se gasifica. Zonas gruesas (superior en palatino, inferior por lingual)</td><td>Presión adecuada, grosores correctos y temperatura de activación bien aplicada</td></tr></table>` }
      ]}
    ]},
  { id: 'u4', icon: '🏭', title: 'Provisionales y fabricación', color: '#e0a23a',
    apartados: [
      { id: 'a7', title: 'Materiales para prótesis provisionales', subs: [
        { t: 'Función de los provisionales', html: `
<p>Los materiales para <mark>prótesis provisionales fijas</mark> sirven para restauraciones no destinadas a medio o largo plazo. Permiten hablar y comer con normalidad. Su correcta fabricación influye en el éxito del tratamiento definitivo.</p>
<ul><li>Protegen el diente y evitan la exposición de dentina y, por tanto, que la pulpa se vea afectada; actúan como aislante térmico.</li>
<li>Sirven de <b>mock-up o maqueta</b>: factor de predictibilidad de la rehabilitación futura.</li>
<li>Permiten ver la adaptabilidad de las estructuras y valorar si hay que modificar el plan de tratamiento.</li>
<li><b>Inconveniente:</b> cambio de color en contacto con sustancias pigmentantes → insatisfacción y gasto adicional.</li></ul>` },
        { t: 'Polvo-líquido (PMMA/PEMA) y pasta-pasta (bisacrílicas)', html: `
<table><tr><th></th><th>Polvo-líquido (PMMA/MMA, PEMA, metacrilato de isobutilo)</th><th>Pasta-pasta (bisacrílicas, tipo composite)</th></tr>
<tr><td><b>Mezcla</b></td><td>Proporción polvo-líquido, mezclado manual</td><td>Cartucho de automezcla con pistola o jeringas individuales</td></tr>
<tr><td><b>Coste</b></td><td>Relativo bajo costo</td><td>Elevado respecto al metacrilato</td></tr>
<tr><td><b>Pulido</b></td><td>Fácil pulido</td><td>No necesitan pulido (gasa y alcohol)</td></tr>
<tr><td><b>Calor / pulpa</b></td><td>Exotermia a tener en cuenta (daño pulpar)</td><td>Mucho menos calor; menor riesgo pulpar</td></tr>
<tr><td><b>Otros</b></td><td>Deben rebasarse antes de fijar (sellado marginal)</td><td>Mayor dureza que PMMA; contracción < 3 %; necesitan matriz o molde</td></tr></table>` },
        { t: 'Bisacrílicas: ventajas y desventajas', html: `
<p><b>Ventajas:</b> fáciles de usar (cartucho de automezcla, jeringas) · no necesitan pulido · fraguado con poca exotermia · reparables con composite o resina fluida · contracción de polimerización baja (< 3 %). Buena resistencia a la rotura, alta resistencia a la compresión y a la flexión, mejor higiene oral y mayor comodidad.</p>
<p><b>Desventajas:</b> poca estabilidad de color (en ciertas marcas) · pueden romperse en zonas de mayor tensión (aunque se reparan con el mismo material, composite tradicional o materiales fluidos) · siempre necesitan matriz o molde · el cartucho de automezcla desperdicia material · coste elevado respecto a las de metacrilato.</p>` }
      ]},
      { id: 'a8', title: 'PNT y procedimientos de fabricación', subs: [
        { t: 'Procedimientos normalizados de trabajo (PNT)', html: `
<p>La <b>elaboración</b> es la preparación de un producto a partir de la combinación de sus componentes. En prótesis: fabricar un producto protésico a partir de las impresiones o escáneres obtenidos por el facultativo. Son imprescindibles unos <b>modelos</b> que reproduzcan la anatomía de la boca.</p>
<p>Los <mark>PNT</mark> los establece cada laboratorio según sus necesidades para que la metodología sea homogénea y se obtenga una calidad constante. Si se modifica una parte para mejorar la calidad, debe especificarse en los protocolos.</p>
<div class="flow"><span>Tipo de prótesis</span><span>Responsabilidad</span><span>Definiciones</span><span>Material</span><span>Método de elaboración</span><span>Advertencia</span><span>Control de calidad</span><span>Firmas</span></div>
<ul><li>Redacción clara, concisa y comprensible; si un apartado no procede, se indica «no aplica».</li>
<li>Dos copias: una para el personal y otra para archivar.</li>
<li>Se revisan periódicamente, anotando cambios y versiones; llevan número de referencia y nombre del laboratorio.</li>
<li>Son un <b>documento de calidad del producto</b>.</li></ul>` },
        { t: 'Ejemplo de PNT: prótesis removible metálica', html: `
<p>Ejemplo del temario (referencia 11, responsable: técnico superior de prótesis dental).</p>
<ul><li><b>Prótesis removible metálica</b> (esquelética): para pacientes que conservan algún diente natural; se sujeta en la mucosa y en los dientes.</li>
<li><b>Vaciado:</b> pasar el negativo de la impresión a positivo, obteniendo el modelo.</li>
<li><b>Paralelómetro:</b> instrumento para determinar las relaciones de paralelismo de las superficies dentales.</li>
<li><b>Revestimiento:</b> capa de aglutinantes (yeso, fosfato o silicato de etilo) que protege una superficie.</li>
<li><b>Materiales:</b> yeso tipo III y IV, desinfectante, revestimiento refractario, cera de modelar, aleación Cr-Co, dientes acrílicos, resina autopolimerizable.</li>
<li><b>Utillaje:</b> cubetas, recortadora, paralelómetro, sistema de duplicación, vibrador, horno, centrífuga, arenadora, compresor, micromotor, pulidora, soldadora por puntos…</li>
<li><b>Control de calidad:</b> verificación de conformidad con la prescripción por el técnico responsable (declaración de conformidad y tarjeta sanitaria).</li></ul>` },
        { t: 'Métodos de elaboración por tipo de prótesis', html: `
<p>Todos terminan con: limpiar la prótesis, verificar la conformidad con la prescripción (declaración de conformidad) y envasar en embalaje definitivo para enviar al prescriptor con la documentación.</p>
<table><tr><th>Prótesis</th><th>Pasos distintivos</th></tr>
<tr><td><b>Removible de resina</b></td><td>Planchas base y rodetes de cera → articulador → montaje de dientes (línea media, incisal, sonrisa, curvas de Spee y Wilson) → prueba → enmuflado y resinado (mufla, prensa o inyectora y bridas) → polimerización anotando la marca de la resina → desenmuflar, repasar y pulir</td></tr>
<tr><td><b>Removible metálica (PPR)</b></td><td>Estudio y diseño con paralelómetro → duplicado con revestimiento → modelado en cera plástica → cera perdida → horno y centrífuga o inductora → óxido de aluminio → anotar marca y lote → baño electrolítico → pulido → montaje de dientes</td></tr>
<tr><td><b>Fija</b></td><td>Laca espaciadora sobre muñones → modelado con cera → encofrado y revestimiento → colado a cera perdida → arenadora → opaquer → masas dentarias (cocer o polimerizar) → glaseado y maquillaje</td></tr>
<tr><td><b>Mixta</b></td><td>Combina estructura fija y removible: soldar anclajes, partes secundarias de los anclajes, y resinado y polimerización de la estructura removible</td></tr>
<tr><td><b>Implantosoportada</b></td><td>Cubeta individual, prueba de impresión con transfers, montar piezas comprobando dimensión vertical y estética, estructura primaria por colado o soldado, microfresadora</td></tr>
<tr><td><b>Fija implantosoportada</b></td><td>Diseño mediante sistema de impresiones, cubeta individual, transfers, modelado, colado, opaquer y masas dentarias</td></tr>
<tr><td><b>Ortodoncia</b></td><td>Comprobar que los modelos se ajustan al diagnóstico → estudio y diseño del aparato → elementos activos y pasivos → resinado y polimerizado o soldado → repasar y pulir</td></tr></table>
<p><b>Trazabilidad:</b> en todos los colados se anota la marca del metal y el número de lote; en resinas y masas, la marca usada.</p>` }
      ]}
    ]}
];
