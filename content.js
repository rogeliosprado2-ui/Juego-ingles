// Capítulo 1 (A1). Tipos: l=escuchar r=leer o=ordenar w=escribir s=hablar. En l y r la primera opción es la correcta.
const T=(t,q,a,b)=>({t,q,a,b});
const POOL={
Farm:[T('l','We need water for the plants.',['Necesitan agua','Necesitan dinero','Necesitan soldados']),T('r','There are no eggs today.',['Hoy no hay huevos','Hoy hay muchos huevos','No hay leche']),T('o','Necesitamos más comida.','We need more food'),T('w','Escribe: «Yo tengo una granja».',['i have a farm'])],
Hospital:[T('l','My head hurts.',['Le duele la cabeza','Le duele la mano','Tiene hambre']),T('r','The doctor is not here.',['El doctor no está','El doctor está aquí','El doctor está enfermo']),T('o','Ella está enferma.','She is sick'),T('s','Pregunta si está bien.',['Are you okay?'])],
Houses:[T('l','My house is very cold.',['Su casa está muy fría','Su casa es muy grande','Su casa está caliente']),T('o','Mi familia es grande.','My family is big'),T('w','Escribe: «Yo puedo ayudarte».',['i can help you']),T('s','Saluda y preséntate.',['Hello, my name is Alex.'])],
Market:[T('r','Apples: two dollars.',['Las manzanas cuestan 2 dólares','Hay 2 manzanas','Las manzanas cuestan 12 dólares']),T('o','¿Cuánto cuesta esto?','How much is this'),T('s','Pide un café con cortesía.',['Can I have a coffee, please?']),T('w','Escribe: «Quiero pan».',['i want bread','i want some bread'])],
School:[T('r','Class starts on Monday.',['La clase empieza el lunes','La clase empieza el domingo','No hay clase el lunes']),T('o','Los niños pueden leer.','The children can read'),T('w','Escribe: «Soy maestro».',['i am a teacher',"i'm a teacher"])],
Barracks:[T('l','Go to the north gate.',['Ve a la puerta norte','Ve a la puerta sur','Ve al puente norte']),T('o','Abran la puerta.','Open the gate'),T('s','Ordena a los soldados detenerse.',['Soldiers, stop!'])]};
const PEOPLE={Farm:'Ben, farmer',Hospital:'Sara, nurse',Houses:'Tom, neighbor',Market:'Lucy, seller',School:'Mr. Lee, teacher',Barracks:'Captain Kim'};
const COST={Hospital:60,School:50,Barracks:50,Houses:40,Farm:40,Market:40};
