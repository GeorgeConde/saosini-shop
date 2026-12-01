// One-off: creates the two buying-intent guides (phase 2, 2026-12-01).
// Idempotent: skips a post whose slug already exists.
// Run: node --env-file=.env.local scripts/create_posts_intencion_compra.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const AUTHOR_ID = 'cmkrqften000211pjyskqnytm'; // Administrador Saosini
const CATEGORY_ID = 'cmllsn9pz000014laye2liarw'; // reproduccion-genetica
const IMAGE = 'https://gkyybhphauhwedcudeyt.supabase.co/storage/v1/object/public/agroaventuras-media/macho_08_0_1794346331426.jpg';

const posts = [
    {
        slug: 'precio-cuy-reproductor',
        title: '¿Cuánto cuesta un cuy reproductor? Precios y qué los define',
        excerpt: 'Cuánto cuesta un cuy reproductor en el Perú, qué hace que un macho valga más que otro y cómo invertir bien en genética para tu granja.',
        metaDescription: 'Precio de un cuy reproductor: lotes de hembras desde S/ 50 y machos elite desde S/ 80 según peso y selección. Qué influye en el precio y cómo elegir bien.',
        featuredImageAlt: 'Macho reproductor elite de Granja Saosini en su jaula',
        content: `Una de las preguntas que más nos hacen por WhatsApp es **cuánto cuesta un cuy reproductor**. La respuesta corta: en Granja Saosini, los **lotes comerciales de hembras y machos jóvenes cuestan S/ 50 por unidad** y los **machos elite tienen precio individual, desde S/ 80**, según su peso y calidad.

Pero el precio por sí solo no dice mucho. Un reproductor es una inversión: va a transmitir su genética a decenas de crías. Por eso conviene entender **qué hace que un cuy valga más que otro**.

## Qué influye en el precio de un cuy reproductor

### 1. El peso y la edad
Un macho de 1200 a 1500 g, listo para empadre, ya demostró que crece bien. Un animal joven de 400 a 500 g cuesta menos porque todavía no llegó a su tamaño adulto y tú asumes el tiempo de crianza.

### 2. La selección individual
Los machos elite se eligen **uno por uno**: se revisa su conformación, su crecimiento y su estado de salud. Cada uno se identifica con su código de jaula, su peso y su foto. Esa selección es lo que eleva su valor.

### 3. La línea genética y la prolificidad
Una buena línea transmite precocidad (llegar antes al peso de venta), buena conversión del alimento y camadas numerosas y sanas. Esto impacta directamente en la rentabilidad de tu granja.

### 4. Las condiciones de crianza
Nuestros reproductores se crían en Layo (Canas, Cusco) a **4,100 m.s.n.m.**, con manejo sanitario y nutricional técnico. Animales criados en condiciones exigentes llegan con buena rusticidad.

## Lotes comerciales o machos elite: ¿qué conviene comprar?

- **Si estás empezando** o quieres crecer en número, los **lotes de hembras a S/ 50** te permiten armar tus pozas con buena base genética a un costo accesible.
- **Si ya tienes una granja** y quieres mejorar tu plantel, un **macho elite** es la forma más rápida de subir el nivel genético: un solo macho bien elegido se empadra con varias hembras.

Lo explicamos con más detalle en [Machos elite o lotes comerciales: ¿qué te conviene?](/blog/machos-elite-o-lotes-comerciales).

## Cómo comprar sin arriesgar tu inversión

1. **Pide fotos, peso y datos** de cada animal antes de comprar.
2. **Pregunta por el manejo sanitario** y el control de parásitos.
3. **Planifica la adaptación** si tu granja está a otra altura o clima.
4. **Evita la consanguinidad**: renovar machos con otra línea mejora tus resultados.

## ¿Quieres ver los precios actualizados?

Los precios de los machos elite cambian según los ejemplares disponibles. Revisa nuestras [líneas de reproductores](/catalogo) o **escríbenos por WhatsApp al 926 069 493** y te enviamos el catálogo con fotos, pesos y precios de cada animal.`,
    },
    {
        slug: 'machos-elite-o-lotes-comerciales',
        title: 'Machos elite o lotes comerciales: ¿qué reproductores te convienen?',
        excerpt: 'Diferencias entre un macho elite y un lote comercial de cuyes, cuándo conviene cada uno y cómo combinarlos para mejorar tu granja.',
        metaDescription: 'Machos elite (1200–1500 g, listos para empadre) o lotes comerciales de hembras de 400–500 g: diferencias, precios y cuál conviene según tu granja.',
        featuredImageAlt: 'Cuyes reproductores de Granja Saosini',
        content: `En Granja Saosini vendemos reproductores en dos líneas: **machos elite** y **lotes comerciales**. Cada una resuelve una necesidad distinta. Aquí te explicamos cuál conviene según el momento de tu granja.

## Machos elite

- **Peso:** de 1200 a 1500 g.
- **Estado:** listos para empadre.
- **Selección:** individual. Cada macho tiene su código de jaula, su peso y su foto, y se vende uno por uno.
- **Precio:** individual, desde S/ 80, según peso y calidad.

**¿Para quién?** Para productores que ya tienen hembras y quieren **mejorar la genética** de su plantel. Un macho elite transmite su conformación y su capacidad de crecimiento a todas sus crías.

## Lotes comerciales

- **Hembras** de 400 a 500 g y **machos jóvenes**.
- **Precio:** S/ 50 por unidad.
- **Cómo elegir:** cada semana grabamos un video del corral para que veas a los animales disponibles.

**¿Para quién?** Para quienes **empiezan una crianza** o quieren **ampliar el número de madres** con una base genética confiable a un precio accesible.

## Comparación rápida

| | Machos elite | Lotes comerciales |
|---|---|---|
| Peso | 1200 – 1500 g | 400 – 500 g (hembras) |
| Venta | Uno por uno, con foto y peso | Por unidad |
| Precio | Desde S/ 80 | S/ 50 |
| Ideal para | Mejorar la genética | Empezar o crecer en número |

## La combinación que más recomendamos

Para empezar con buen pie, muchos productores combinan **un macho elite con un grupo de hembras del lote comercial**. Así arrancas con número de madres y, a la vez, con un padre seleccionado que mejora a toda la primera generación.

Si ya tienes tu plantel, **renovar el macho** cada cierto tiempo con otra línea evita la consanguinidad y mantiene el rendimiento de tu granja. Aprende cómo hacerlo en nuestra guía de [selección y empadre](/blog/seleccion-y-empadre-como-mejorar-la-genetica-de-tu-granja).

## ¿Cuál es el tuyo?

Mira nuestras [líneas de reproductores](/catalogo) o **escríbenos por WhatsApp al 926 069 493**. Te recomendamos la mejor opción según el tamaño de tu granja, tu altura y tu presupuesto.`,
    },
];

(async () => {
    for (const post of posts) {
        const exists = await prisma.blogPost.findUnique({ where: { slug: post.slug } });
        if (exists) {
            console.log('skip (exists):', post.slug);
            continue;
        }
        await prisma.blogPost.create({
            data: {
                ...post,
                featuredImage: IMAGE,
                categoryId: CATEGORY_ID,
                authorId: AUTHOR_ID,
                status: 'PUBLISHED',
                publishedAt: new Date(),
            },
        });
        console.log('created:', post.slug);
    }
})().finally(() => prisma.$disconnect());
