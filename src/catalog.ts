import { additionalAliases, expansion } from "./catalogExpansion";

export const categories = [
  { id: "verduras", label: "Verduras", icon: "🥕" },
  { id: "frutas", label: "Frutas", icon: "🍎" },
  { id: "proteinas", label: "Carne y proteínas", icon: "🥩" },
  { id: "lacteos", label: "Lácteos y refrigerados", icon: "🐄" },
  { id: "despensa", label: "Despensa", icon: "🍚" },
  { id: "panaderia", label: "Panadería", icon: "🥖" },
  { id: "bebidas", label: "Bebidas", icon: "🧃" },
  { id: "higiene", label: "Higiene", icon: "🪥" },
  { id: "aseo", label: "Limpieza", icon: "🧽" },
  { id: "hogar", label: "Hogar", icon: "🏠" },
  { id: "ferreteria", label: "Ferretería", icon: "🔧" },
  { id: "vegano", label: "Vegano", icon: "🌱" },
  { id: "farmacia", label: "Farmacia", icon: "➕" },
  { id: "escolar", label: "Escolar", icon: "✏️" },
  { id: "licoreria", label: "Licorería", icon: "🍷" },
  { id: "congelados", label: "Congelados", icon: "❄️" },
  { id: "mascotas", label: "Mascotas", icon: "🐾" },
  { id: "bebes", label: "Bebés y maternidad", icon: "🍼" },
  { id: "snacks", label: "Snacks y dulces", icon: "🍿" },
  { id: "jardineria", label: "Jardinería y agricultura", icon: "🪴" },
  { id: "automotor", label: "Automóviles y motos", icon: "🚗" },
  { id: "belleza", label: "Belleza y cosmética", icon: "💄" },
  { id: "tecnologia", label: "Tecnología y accesorios", icon: "🔌" },
  { id: "fiestas", label: "Fiestas y celebraciones", icon: "🎉" },
  { id: "otros", label: "Otros", icon: "🛒" },
] as const;

export type Category = (typeof categories)[number]["id"];

export const units = ["un", "kg", "g", "L", "ml", "paquete", "manojo"] as const;
export type Unit = (typeof units)[number];

export type Product = { name: string; category: Category; unit: Unit };
const dietaryTags = ["vegano", "vegetariano", "sin-gluten", "perecedero"] as const;
const storageTypes = ["ambient", "refrigerated", "frozen"] as const;
type CatalogTag = (typeof dietaryTags)[number];
type CatalogStorage = (typeof storageTypes)[number];

export type CatalogProduct = Product & {
  id: string;
  defaultUnit: Unit;
  availableUnits: Unit[];
  emoji: string;
  active: boolean;
  subcategory?: string;
  aliases?: string[];
  variants?: string[];
  tags?: CatalogTag[];
  storage?: CatalogStorage;
  note?: string;
};
export const pharmacyNotice = "Consulta a un médico y evita automedicarte.";

const categoryOverrides: [Category, string[]][] = [
  ["bebidas", ["Bebida de soya", "Bebida de arroz", "Leche de almendras", "Bebida de avena"]],
  ["lacteos", ["Tofu", "Yogur vegetal", "Queso vegetal", "Margarina vegetal", "Tempeh", "Seitán"]],
  ["despensa", ["Soya texturizada", "Levadura nutricional", "Fideos sin huevo", "Proteína de arveja", "Mayonesa vegana", "Crema vegetal para cocinar", "Hummus", "Leche de coco en lata"]],
  ["congelados", ["Hamburguesa vegetal", "Salchichas vegetales", "Hamburguesa de lentejas", "Edamame"]],
  ["snacks", ["Galletas veganas"]],
  ["mascotas", ["Arena para gato", "Bolsas para mascotas", "Cepillo para mascotas", "Champú para mascotas", "Comida para gato",
    "Comida para perro", "Juguete para perro", "Plato para mascotas", "Premios para perro", "Rascador para gato", "Snacks para gato"]],
  ["bebes", ["Pañales", "Pañitos húmedos", "Aceite para bebé", "Crema para pañal"]],
  ["belleza", ["Agua micelar", "Discos desmaquillantes"]],
  ["jardineria", ["Manguera de jardín"]],
  ["tecnologia", ["Pilas AA", "Pilas AAA"]],
  ["farmacia", ["Curitas", "Vendas adhesivas", "Termómetro digital"]],
  ["escolar", ["Cuaderno", "Bolígrafo", "Marcador", "Tijeras", "Cinta correctora", "Carpeta", "Sacapuntas", "Regla escolar",
    "Goma de borrar", "Resma de papel", "Sobres", "Lápices de colores", "Pegatinas"]],
];
export const catalogCategoryOverrides: Partial<Record<string, Category>> = Object.fromEntries(
  categoryOverrides.flatMap(([category, names]) => names.map((name) => [name, category] as const)),
);

const productNotes: Record<string, string> = {
  Aspirina: "Analgésico. " + pharmacyNotice,
  Paracetamol: "Medicamento para el dolor o la fiebre. " + pharmacyNotice,
  Ibuprofeno: "Analgésico antiinflamatorio. " + pharmacyNotice,
};

const regionalNames: Record<string, string[]> = {
  Preservativos: ["condones", "condón"],
  Paracetamol: ["acetaminofén"],
  Aspirina: ["ácido acetilsalicílico"],
  "Levadura nutricional": ["levadura de cerveza nutricional"],
  "Cebolla cabezona": ["cebolla de bulbo", "cebolla redonda"],
  "Papa criolla": ["papa amarilla"],
  "Papa pastusa": ["papa blanca", "patata"],
  Yuca: ["mandioca", "casava"],
  "Plátano verde": ["plátano macho", "plátano de cocinar"],
  Pepino: ["pepino cohombro"],
  Habichuela: ["chaucha", "vainita", "ejote", "judía verde"],
  Pimentón: ["morrón", "pimiento dulce", "ají morrón"],
  Remolacha: ["betabel", "betarraga"],
  Aguacate: ["palta"],
  Mazorca: ["choclo", "jojoto", "elote"],
  Calabacín: ["zucchini", "zapallito italiano"],
  Ahuyama: ["auyama", "zapallo", "calabaza"],
  "Cebolla larga": ["cebollín", "cebolla junca", "cebolla de verdeo"],
  Batata: ["camote", "boniato", "batata dulce"],
  "Arveja fresca": ["guisante", "petit pois", "chícharo"],
  Banano: ["banana", "cambur", "guineo"],
  Fresa: ["frutilla"],
  Papaya: ["lechosa", "mamón"],
  Piña: ["ananá", "ananás"],
  Maracuyá: ["parchita", "fruta de la pasión"],
  Sandía: ["patilla"],
  Durazno: ["melocotón"],
  "Carne molida": ["carne picada"],
  Salchichas: ["frankfurters"],
  Mantequilla: ["manteca"],
  Arequipe: ["dulce de leche", "manjar blanco"],
  Fríjol: ["frijol", "caraota", "poroto", "habichuela seca"],
  Panela: ["papelón", "chancaca", "piloncillo"],
  "Maíz para crispetas": ["maíz pisingallo", "maíz para cotufas", "maíz para pochoclo", "maíz para palomitas"],
  "Harina de maíz precocida": ["harina para arepas", "harina pan"],
  "Fécula de maíz": ["maicena", "maizena"],
  Maní: ["cacahuate", "cacahuete"],
  Gaseosa: ["refresco", "soda", "bebida gaseosa"],
  "Agua con gas": ["sifón de soda"],
  "Crema dental": ["pasta de dientes", "dentífrico"],
  "Copitos de algodón": ["hisopos", "cotonetes"],
  Curitas: ["apósitos adhesivos", "tiritas"],
  Lavaloza: ["lavaplatos", "detergente para platos"],
  Cloro: ["lavandina", "lejía"],
  Trapero: ["coleto", "mopa", "trapeador"],
  Balde: ["cubo", "tobo"],
  "Toallas de papel": ["rollo de cocina", "papel absorbente"],
  "Portacomidas": ["vianda", "lonchera"],
  "Bombillo LED": ["bombita LED", "foco LED", "lámpara LED"],
  "Cinta métrica": ["flexómetro", "metro retráctil"],
  Chazos: ["tarugos", "tacos de pared", "ramplús"],
  "Bridas plásticas": ["precintos", "tirrap"],
  "Bolígrafo": ["lapicera", "birome", "lapicero"],
  "Puerro": ["ajo porro", "poro"],
  "Berenjena morada": ["berenjena negra"],
  "Judías blancas": ["porotos alubia", "caraotas blancas"],
  "Frijoles negros en lata": ["caraotas negras en lata"],
  "Palmitos en conserva": ["palmitos en lata"],
  Uchuva: ["aguaymanto", "uvilla", "physalis"],
  Níspero: ["mispero", "níspero japonés"],
  "Achicoria": ["radicheta"],
  "Panceta": ["tocineta", "tocino", "bacon"],
  "Dulce de guayaba": ["bocadillo de guayaba", "conserva de guayaba"],
  "Papel manteca": ["papel encerado"],
  "Trapo de piso": ["paño de piso"],
  "Paño de cocina": ["toalla de cocina"],
  "Vendas adhesivas": ["vendas autoadhesivas"],
  "Tornillos para madera": ["tirafondos"],
  "Cinta adhesiva transparente": ["cinta cristal", "cinta para embalar"],
};

const groups: [Category, Unit, string[]][] = [
  ["verduras", "kg", ["Tomate", "Cebolla cabezona", "Papa criolla", "Papa pastusa", "Yuca", "Zanahoria", "Plátano verde", "Pepino", "Habichuela", "Pimentón", "Remolacha"]],
  ["verduras", "un", ["Lechuga", "Brócoli", "Coliflor", "Aguacate", "Ajo", "Mazorca", "Calabacín", "Ahuyama"]],
  ["verduras", "manojo", ["Cilantro", "Espinaca", "Cebolla larga", "Perejil"]],
  ["frutas", "kg", ["Banano", "Mango", "Guayaba", "Fresa", "Uva", "Mandarina", "Naranja", "Limón", "Lulo", "Tomate de árbol", "Granadilla", "Maracuyá"]],
  ["frutas", "un", ["Manzana", "Pera", "Papaya", "Piña", "Sandía", "Melón"]],
  ["proteinas", "kg", ["Pechuga de pollo", "Muslos de pollo", "Carne molida", "Carne de res", "Lomo de cerdo", "Tilapia", "Salmón"]],
  ["proteinas", "un", ["Huevo", "Atún en lata", "Sardinas en lata"]],
  ["proteinas", "paquete", ["Chorizo", "Salchichas", "Jamón"]],
  ["lacteos", "L", ["Leche entera", "Leche deslactosada", "Yogur natural"]],
  ["lacteos", "g", ["Queso campesino", "Queso mozzarella", "Mantequilla", "Cuajada"]],
  ["lacteos", "un", ["Crema de leche", "Arequipe"]],
  ["despensa", "kg", ["Arroz", "Lentejas", "Fríjol", "Garbanzos", "Azúcar", "Harina de trigo"]],
  ["despensa", "paquete", ["Pasta", "Harina de maíz", "Avena", "Panela", "Sal", "Café molido", "Chocolate de mesa", "Cereal", "Galletas", "Maíz para crispetas"]],
  ["despensa", "un", ["Aceite", "Vinagre", "Salsa de tomate", "Mayonesa", "Miel", "Caldo de pollo"]],
  ["panaderia", "un", ["Pan de molde", "Pan francés", "Almojábana", "Pandebono", "Croissant"]],
  ["panaderia", "paquete", ["Arepas", "Tortillas", "Tostadas"]],
  ["bebidas", "L", ["Agua", "Jugo de naranja", "Gaseosa", "Agua con gas"]],
  ["bebidas", "paquete", ["Té", "Aromática"]],
  ["verduras", "kg", ["Batata", "Berenjena", "Arracacha", "Arveja fresca", "Jengibre"]],
  ["verduras", "un", ["Repollo", "Champiñones", "Apio", "Rábano"]],
  ["frutas", "kg", ["Mora", "Pitahaya", "Kiwi", "Arándanos", "Durazno"]],
  ["frutas", "un", ["Coco", "Guanábana"]],
  ["proteinas", "kg", ["Costilla de cerdo", "Sobrebarriga", "Hígado de res", "Trucha", "Camarón", "Alitas de pollo"]],
  ["lacteos", "un", ["Leche condensada", "Kumis", "Yogur griego"]],
  ["lacteos", "g", ["Queso parmesano", "Queso doble crema", "Queso crema"]],
  ["despensa", "paquete", ["Quinua", "Cuscús", "Almidón de yuca", "Fécula de maíz", "Granola", "Arequipe en polvo", "Gelatina", "Uvas pasas", "Maní", "Almendras", "Coco rallado"]],
  ["despensa", "un", ["Aceite de oliva", "Mostaza", "Salsa de soya", "Salsa BBQ", "Pasta de tomate", "Aceitunas", "Pepinillos", "Maíz dulce en lata", "Mermelada", "Pimienta", "Comino", "Orégano", "Canela"]],
  ["panaderia", "un", ["Pan integral", "Baguette", "Buñuelo", "Mogolla", "Pan para hamburguesa"]],
  ["bebidas", "L", ["Leche de almendras", "Jugo de guayaba", "Bebida de avena", "Agua de coco"]],
  ["bebidas", "paquete", ["Chocolate en polvo", "Café instantáneo", "Té verde"]],
  ["higiene", "un", ["Jabón de manos", "Champú", "Crema dental", "Jabón corporal", "Acondicionador", "Cepillo de dientes", "Hilo dental", "Enjuague bucal", "Desodorante", "Protector solar", "Crema corporal", "Gel antibacterial", "Máquina de afeitar", "Espuma de afeitar", "Peine", "Cepillo para el cabello", "Cortaúñas", "Bálsamo labial", "Agua micelar", "Jabón facial", "Crema para peinar"]],
  ["higiene", "paquete", ["Papel higiénico", "Toallas higiénicas", "Protectores diarios", "Tampones", "Pañales", "Pañitos húmedos", "Pañuelos desechables", "Copitos de algodón", "Algodón", "Discos desmaquillantes", "Curitas"]],
  ["aseo", "un", ["Lavaloza", "Detergente", "Suavizante", "Desinfectante", "Cloro", "Esponja", "Limpiador multiusos", "Limpiavidrios", "Desengrasante", "Quitamanchas", "Limpiador de pisos", "Limpiador de baño", "Limpiador de inodoro", "Jabón para ropa", "Cera para pisos", "Escoba", "Recogedor", "Trapero", "Balde", "Cepillo de limpieza", "Cepillo para inodoro", "Paño de microfibra", "Ambientador", "Destapador de inodoro", "Cepillo para ropa", "Plumero", "Repuesto de trapero"]],
  ["aseo", "paquete", ["Bolsas de basura", "Guantes de aseo", "Estropajos", "Toallitas desinfectantes", "Pastillas para lavavajillas"]],
  ["hogar", "un", ["Papel aluminio", "Papel film", "Papel para hornear", "Encendedor", "Termo", "Vaso medidor", "Colador", "Tabla de picar", "Abrelatas", "Sacacorchos", "Rallador", "Espátula de cocina", "Portacomidas", "Bandeja para hielo", "Jarra", "Sartén", "Olla", "Plato", "Vaso", "Taza", "Manta", "Toalla de baño", "Cortina de baño", "Alfombra de baño", "Canasta para ropa", "Organizador", "Caja plástica", "Protector de colchón"]],
  ["hogar", "paquete", ["Toallas de papel", "Servilletas", "Bolsas herméticas", "Filtros de café", "Fósforos", "Velas", "Ganchos para ropa", "Pinzas para ropa", "Recipientes herméticos", "Vasos desechables", "Platos desechables"]],
  ["ferreteria", "un", ["Bombillo LED", "Linterna", "Extensión eléctrica", "Multitoma", "Adaptador de enchufe", "Cinta aislante", "Cinta métrica", "Cinta de enmascarar", "Cinta doble faz", "Cinta de teflón", "Martillo", "Destornillador de estrella", "Destornillador de pala", "Alicate", "Llave ajustable", "Llave Allen", "Nivel", "Bisturí", "Taladro", "Broca", "Candado", "Bisagra", "Picaporte", "Silicona", "Pegante instantáneo", "Pegante para madera", "Lubricante multiusos", "Lija", "Brocha", "Rodillo para pintura", "Bandeja para pintura", "Masilla", "Pintura", "Espátula para masilla", "Gafas de protección", "Guantes de trabajo", "Manguera de jardín", "Abrazadera", "Cuerda", "Alambre"]],
  ["ferreteria", "paquete", ["Pilas AA", "Pilas AAA", "Tornillos", "Clavos", "Chazos", "Tuercas", "Arandelas", "Bridas plásticas", "Ganchos adhesivos"]],
  ["otros", "paquete", ["Comida para perro", "Comida para gato", "Arena para gato", "Bolsas para mascotas"]],
  ["otros", "un", ["Champú para mascotas", "Cuaderno", "Bolígrafo", "Marcador", "Tijeras"]],
  ["verduras", "un", ["Repollo morado", "Acelga", "Boniato morado", "Zapallito redondo"]],
  ["frutas", "kg", ["Ciruela", "Cereza", "Higo", "Membrillo"]],
  ["proteinas", "kg", ["Vacío", "Matambre", "Milanesas", "Carne para mechada"]],
  ["lacteos", "un", ["Leche en polvo", "Queso rallado", "Leche evaporada"]],
  ["despensa", "paquete", ["Harina de maíz precocida", "Harina integral", "Yerba mate", "Mate cocido", "Sémola", "Porotos negros", "Caraotas rojas", "Sopa de fideos"]],
  ["despensa", "un", ["Salsa inglesa", "Dulce de membrillo", "Dulce de batata", "Salsa picante", "Puré de tomate"]],
  ["panaderia", "un", ["Medialuna", "Facturas", "Cachito de jamón", "Pan de yuca"]],
  ["bebidas", "L", ["Malta", "Horchata", "Jugo de manzana"]],
  ["higiene", "un", ["Protector labial con FPS", "Talco corporal", "Cepillo interdental"]],
  ["aseo", "un", ["Jabón en barra para lavar ropa", "Detergente líquido para ropa", "Repelente de insectos"]],
  ["hogar", "un", ["Mate", "Bombilla para mate", "Cucharón", "Repasador"]],
  ["ferreteria", "un", ["Pistola para silicona", "Llave de tubo", "Pinza de punta", "Pistola encoladora"]],
  ["verduras", "un", ["Puerro", "Berenjena morada", "Repollo chino", "Coles de Bruselas", "Espárragos", "Chayote", "Hinojo", "Alcachofa", "Endivia"]],
  ["verduras", "manojo", ["Berros", "Albahaca", "Menta", "Achicoria", "Rúcula", "Eneldo", "Tomillo fresco", "Romero fresco"]],
  ["frutas", "kg", ["Nectarina", "Frambuesa", "Uchuva", "Níspero", "Uva verde", "Toronja", "Damasco", "Guinda", "Tamarindo"]],
  ["frutas", "un", ["Carambola", "Mamey", "Zapote", "Feijoa"]],
  ["proteinas", "kg", ["Higaditos de pollo", "Pavo molido", "Bagre", "Merluza", "Calamar", "Pulpo", "Lengua de res", "Panceta", "Churrasco"]],
  ["proteinas", "paquete", ["Tocino ahumado", "Mortadela", "Salame", "Salchichón", "Tofu"]],
  ["lacteos", "g", ["Queso gouda", "Queso cheddar", "Queso de cabra", "Ricota", "Queso provolone"]],
  ["lacteos", "un", ["Postre de vainilla", "Yogur bebible", "Crema agria", "Kéfir"]],
  ["despensa", "paquete", ["Fideos de arroz", "Pasta integral", "Arroz integral", "Arroz para sushi", "Sémola de maíz", "Fideos para lasaña", "Judías blancas", "Arvejas partidas", "Pasas de ciruela", "Semillas de chía", "Linaza", "Nueces", "Pistachos", "Semillas de girasol", "Cacao en polvo", "Pan rallado", "Puré de papa instantáneo"]],
  ["despensa", "un", ["Tomates en conserva", "Frijoles negros en lata", "Palmitos en conserva", "Encortidos", "Alcaparras", "Vinagre balsámico", "Aceite de girasol", "Aceite de coco", "Tahini", "Mantequilla de maní", "Dulce de guayaba", "Levadura seca", "Polvo de hornear", "Bicarbonato", "Páprika", "Cúrcuma", "Nuez moscada", "Laurel seco"]],
  ["panaderia", "un", ["Pan de centeno", "Pan pita", "Pan para perro caliente", "Pan brioche", "Empanadas", "Tequeños", "Alfajores", "Bizcochos salados"]],
  ["bebidas", "L", ["Ginger ale", "Jugo de maracuyá", "Jugo de tomate", "Bebida de soya", "Bebida de arroz", "Agua tónica"]],
  ["higiene", "un", ["Cepillo desenredante", "Crema de manos", "Piedra pómez", "Jabón neutro", "Aceite para bebé", "Crema para pañal", "Vendas adhesivas", "Termómetro digital"]],
  ["aseo", "un", ["Jabón para ropa delicada", "Limpiador de acero", "Limpiador de horno", "Pulidor de muebles", "Quitapelusas", "Trapo de piso", "Escobilla para vidrios"]],
  ["hogar", "un", ["Papel manteca", "Paño de cocina", "Individual de mesa", "Mantel", "Guante de horno", "Reloj de cocina", "Prensa para café", "Jabonera", "Colgador de puerta", "Cesto organizador", "Funda para almohada", "Sábana ajustable"]],
  ["ferreteria", "un", ["Probador de voltaje", "Regleta", "Protector de sobretensión", "Cutter de precisión", "Llave para tubos", "Escuadra", "Prensa de banco", "Serrucho", "Pistola de calafateo", "Cinta adhesiva transparente", "Burlete", "Sellador para madera", "Pintura en aerosol"]],
  ["ferreteria", "paquete", ["Tornillos para madera", "Pasadores", "Remaches", "Terminales eléctricos", "Tapones de goma"]],
  ["otros", "un", ["Juguete para perro", "Rascador para gato", "Plato para mascotas", "Cepillo para mascotas", "Cinta correctora", "Carpeta", "Sacapuntas", "Regla escolar", "Goma de borrar"]],
  ["otros", "paquete", ["Resma de papel", "Sobres", "Lápices de colores", "Pegatinas", "Premios para perro", "Snacks para gato"]],
  ["vegano", "paquete", ["Tempeh", "Seitán", "Soya texturizada", "Levadura nutricional", "Hamburguesa vegetal", "Salchichas vegetales", "Queso vegetal", "Fideos sin huevo", "Galletas veganas", "Proteína de arveja", "Hamburguesa de lentejas", "Edamame"]],
  ["vegano", "un", ["Yogur vegetal", "Mayonesa vegana", "Crema vegetal para cocinar", "Hummus", "Margarina vegetal", "Leche de coco en lata"]],
  ["farmacia", "paquete", ["Preservativos", "Gasas estériles", "Suero oral en sobres", "Guantes desechables", "Tapabocas", "Aspirina", "Paracetamol", "Ibuprofeno", "Vendas elásticas", "Tiras reactivas para glucosa"]],
  ["farmacia", "un", ["Esparadrapo", "Suero fisiológico", "Solución para lentes de contacto", "Compresa fría reutilizable", "Pastillero", "Botiquín", "Alcohol antiséptico"]],
  ["escolar", "un", ["Cartuchera", "Mochila escolar", "Lápiz", "Transportador", "Compás", "Calculadora", "Engrapadora", "Pegante en barra", "Cartulina", "Block de dibujo", "Pincel escolar", "Resaltador", "Papel crepé", "Foamy"]],
  ["escolar", "paquete", ["Crayones", "Acuarelas", "Plastilina", "Marcadores borrables", "Clips", "Fichas bibliográficas"]],
  ["licoreria", "un", ["Cerveza", "Cerveza sin alcohol", "Vino tinto", "Vino blanco", "Vino rosado", "Vino espumoso", "Sidra", "Ron", "Whisky", "Vodka", "Ginebra", "Tequila", "Mezcal", "Aguardiente", "Fernet", "Vermut", "Brandy", "Pisco", "Licor de café", "Amaretto"]],
];

export const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleLowerCase("es");

const alternatives = new Set([
  "Tofu", "Bebida de soya", "Bebida de arroz", "Leche de almendras", "Bebida de avena",
  "Bebida de coco", "Bebida de anacardos", "Bebida de avellanas", "Crema de coco", "Leche en polvo de coco",
  "Mantequilla de almendras", "Mantequilla de anacardos", "Proteína vegetal en polvo", "Carne vegetal",
  "Sustituto vegetal de huevo", "Agar-agar", "Yogur vegetal", "Nuggets vegetales", "Queso vegetal", "Margarina vegetal",
]);

function aliasesFor(name: string) {
  return [...new Set([...(regionalNames[name] ?? []), ...(additionalAliases[name] ?? [])])];
}

export function productNames(product: Pick<CatalogProduct, "name" | "aliases" | "variants">) {
  return [product.name, ...(product.aliases ?? aliasesFor(product.name)), ...(product.variants ?? [])];
}

function reasonableUnits(unit: Unit): Unit[] {
  if (unit === "kg" || unit === "g") return [unit, unit === "kg" ? "g" : "kg"];
  if (unit === "L" || unit === "ml") return [unit, unit === "L" ? "ml" : "L"];
  if (unit === "paquete") return [unit, "un"];
  return [unit];
}

function classify(name: string, category: Category, unit: Unit, subcategory?: string): CatalogProduct {
  const finalCategory = catalogCategoryOverrides[name] ?? category;
  const aliases = aliasesFor(name);
  const tags: CatalogTag[] = [];
  const freshProduce = finalCategory === "verduras" || finalCategory === "frutas";
  if (category === "vegano" || alternatives.has(name) || freshProduce || /vegan[oa]s?$/i.test(name)) tags.push("vegano", "vegetariano");
  if (name.includes("sin gluten")) tags.push("sin-gluten");
  if (freshProduce || finalCategory === "lacteos" || finalCategory === "congelados") tags.push("perecedero");
  const storage = finalCategory === "congelados" ? "frozen" : finalCategory === "lacteos" ? "refrigerated"
    : ["despensa", "snacks", "ferreteria"].includes(finalCategory) || name === "Aguacate" ? "ambient" : undefined;
  return {
    id: normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    name, category: finalCategory, unit, defaultUnit: unit,
    availableUnits: name === "Aguacate" ? ["un", "kg", "g"] : reasonableUnits(unit),
    emoji: name === "Aguacate" ? "🥑" : categories.find((entry) => entry.id === finalCategory)!.icon,
    active: true,
    ...(subcategory && { subcategory }),
    ...(aliases.length && { aliases }),
    ...(name === "Aguacate" && { variants: ["Hass", "Papelillo", "Criollo"] }),
    ...(tags.length && { tags }),
    ...(storage && { storage }),
    ...(productNotes[name] && { note: productNotes[name] }),
  };
}

export const catalog: CatalogProduct[] = [
  ...groups.flatMap(([category, unit, names]) => names.map((name) => classify(name, category, unit))),
  ...expansion.flatMap(([category, unit, names, subcategory]) =>
    names.split(", ").map((name) => classify(name, category, unit, subcategory))),
];

function shortTexts(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === "string" && Boolean(entry.trim()) && entry.length <= 80).slice(0, 20);
}

export function parseCatalog(value: unknown): CatalogProduct[] | undefined {
  if (!Array.isArray(value) || !value.length) return undefined;
  const products: CatalogProduct[] = [];
  const names = new Set<string>();
  const ids = new Set<string>();
  for (const entry of value) {
    if (!entry || typeof entry !== "object") return undefined;
    const { name, category, unit, aliases, note, id, defaultUnit, availableUnits, emoji, subcategory, tags, variants, storage, active } = entry as Record<string, unknown>;
    const validCategory = categories.find((candidate) => candidate.id === category);
    const validUnit = units.find((candidate) => candidate === (defaultUnit ?? unit));
    if (typeof name !== "string" || !name.trim() || name.length > 80 || !validCategory || !validUnit) {
      return undefined;
    }
    const key = normalize(name);
    const defaults = classify(name.trim(), validCategory.id, validUnit);
    const productId = typeof id === "string" && /^[a-z0-9-]{1,100}$/.test(id) ? id : defaults.id;
    if (!productId || names.has(key) || ids.has(productId)) return undefined;
    names.add(key);
    ids.add(productId);
    const validAliases = shortTexts(aliases);
    const validVariants = shortTexts(variants);
    const validTags = dietaryTags.filter((tag) => Array.isArray(tags) && tags.includes(tag));
    const validStorage = storageTypes.find((candidate) => candidate === storage);
    const validUnits = units.filter((candidate) => Array.isArray(availableUnits) && availableUnits.includes(candidate));
    products.push({
      ...defaults, id: productId, active: active !== false,
      ...(validUnits.length && { availableUnits: [...new Set([validUnit, ...validUnits])] }),
      ...(typeof emoji === "string" && emoji.length > 0 && emoji.length <= 16 && { emoji }),
      ...(typeof subcategory === "string" && subcategory.trim() && subcategory.length <= 80 && { subcategory: subcategory.trim() }),
      ...(validAliases.length && { aliases: validAliases }),
      ...(validVariants.length && { variants: validVariants }),
      ...(validTags.length && { tags: validTags }),
      ...(validStorage && { storage: validStorage }),
      ...(typeof note === "string" && note.length <= 240 && note.trim() ? { note: note.trim() } : {}),
    });
  }
  return products;
}
