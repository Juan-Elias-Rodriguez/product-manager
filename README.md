# ProductManager

Proyecto final del módulo de Backend con JavaScript y Node.js. Contiene una clase `ProductManager` que administra productos en memoria, con IDs autoincrementales, validaciones y manejo de errores, y un script de pruebas que muestra los resultados y los errores en la consola.

## Archivos

| Archivo | Descripción |
|---|---|
| `ProductManager.js` | Clase `ProductManager` con los métodos para agregar, obtener, buscar y actualizar productos. |
| `test.js` | Script de pruebas que usa la clase y muestra los resultados y errores en consola. |
| `README.md` | Este documento. |
| `evidencias/` | Capturas de pantalla de la consola con la ejecución de las pruebas. |

## Pre-requisitos

- Tener **Node.js** instalado (versión 18 o superior). Se puede descargar desde https://nodejs.org.
- Para comprobarlo, ejecutar en la terminal:

```
node --version
```

## Cómo ejecutar las pruebas

1. Descargar o clonar este repositorio.
2. Abrir una terminal en la carpeta del proyecto (la que contiene `test.js`).
3. Ejecutar:

```
node test.js
```

No hace falta instalar dependencias: el proyecto usa solo Node.js.

## Qué hace la clase ProductManager

- **Constructor:** inicializa un arreglo `products` vacío y un contador `nextId` que empieza en 1.
- **`addProduct(datos)`:** valida los datos, comprueba que el código no esté repetido, asigna un ID autoincremental y devuelve el producto creado.
- **`getProducts()`:** devuelve una copia del arreglo con todos los productos.
- **`getProductById(id)`:** devuelve el producto con ese ID o lanza un error si no existe.
- **`updateProduct(id, cambios)`:** actualiza uno o más campos de un producto existente. No permite cambiar el ID, usar campos que no existen ni repetir un código.

### Campos de un producto

| Campo | Tipo | Regla |
|---|---|---|
| `nombre` | texto | obligatorio, no vacío |
| `descripcion` | texto | obligatorio, no vacío |
| `precio` | número | obligatorio, mayor que 0 |
| `stock` | número entero | obligatorio, mayor o igual a 0 |
| `codigo` | texto | obligatorio, único entre los productos |

### Errores

Cuando un dato es inválido, falta un campo o el producto no existe, los métodos lanzan un error con `throw new Error(...)` y un mensaje claro. En `test.js` esos errores se capturan con `try/catch` y se muestran en la consola.

## Ejemplo de uso

```js
const ProductManager = require("./ProductManager");

const manager = new ProductManager();

manager.addProduct({
  nombre: "Teclado",
  descripcion: "Teclado mecánico",
  precio: 100,
  stock: 10,
  codigo: "TEC001",
});

console.log(manager.getProducts());
console.log(manager.getProductById(1));
manager.updateProduct(1, { precio: 120 });
```

## Qué prueba test.js

1. El arreglo de productos está vacío al iniciar.
2. Se agregan dos productos válidos y reciben los IDs 1 y 2.
3. Se obtienen todos los productos.
4. Se busca un producto por ID, existente e inexistente.
5. Se actualizan productos: un caso válido y casos con error (ID inexistente, precio negativo, cambio de ID, campo inexistente, código repetido).
6. Se prueban las validaciones al agregar: campo faltante, precio como texto, stock decimal, código repetido y dato que no es un objeto.
7. Se muestra el estado final: cantidad de productos y próximo ID disponible.

Las líneas que empiezan con `OK` son pruebas que funcionaron y las que empiezan con `ERROR` son errores esperados que la clase detectó correctamente.

## Evidencias

Capturas de pantalla de la consola con la ejecución de `node test.js`, en orden (están en la carpeta [`evidencias/`](./evidencias)):

**1. Inicio: arreglo vacío y productos agregados con IDs autoincrementales**

![Captura 1](evidencias/captura1.png)

**2. Obtener todos los productos y buscar por ID**

![Captura 2](evidencias/captura2.png)

**3. Actualizaciones válidas y errores al actualizar**

![Captura 3](evidencias/captura3.png)

**4. Validaciones al agregar y estado final**

![Captura 4](evidencias/captura4.png)

## Autor

Rodríguez Juan Elías
