// test.js
// Pruebas manuales de la clase ProductManager. Se ejecuta con: node test.js

const ProductManager = require("./ProductManager");

// Función auxiliar: ejecuta una prueba y muestra el resultado o el error
function probar(descripcion, accion) {
  try {
    const resultado = accion();
    console.log(`OK    - ${descripcion}`);
    if (resultado !== undefined) {
      console.log(resultado);
    }
  } catch (error) {
    console.log(`ERROR - ${descripcion}: ${error.message}`);
  }
}

const manager = new ProductManager();

console.log("=== 1. Arreglo inicial vacío ===");
probar("getProducts() al inicio", () => manager.getProducts());

console.log("\n=== 2. Agregar productos válidos (IDs autoincrementales) ===");
probar("Agregar Teclado", () =>
  manager.addProduct({ nombre: "Teclado", descripcion: "Teclado mecánico", precio: 100, stock: 10, codigo: "TEC001" })
);
probar("Agregar Mouse", () =>
  manager.addProduct({ nombre: "Mouse", descripcion: "Mouse inalámbrico", precio: 50, stock: 25, codigo: "MOU001" })
);

console.log("\n=== 3. Obtener todos los productos ===");
probar("getProducts()", () => manager.getProducts());

console.log("\n=== 4. Buscar por ID ===");
probar("getProductById(1)", () => manager.getProductById(1));
probar("getProductById(99) inexistente", () => manager.getProductById(99));

console.log("\n=== 5. Actualizar productos ===");
probar("updateProduct(1, precio 120 y stock 8)", () => manager.updateProduct(1, { precio: 120, stock: 8 }));
probar("updateProduct(99) inexistente", () => manager.updateProduct(99, { precio: 10 }));
probar("updateProduct(1) con precio negativo", () => manager.updateProduct(1, { precio: -5 }));
probar("updateProduct(1) intentando cambiar el id", () => manager.updateProduct(1, { id: 50 }));
probar("updateProduct(1) con campo inexistente", () => manager.updateProduct(1, { color: "negro" }));
probar("updateProduct(2) con código repetido", () => manager.updateProduct(2, { codigo: "TEC001" }));

console.log("\n=== 6. Validaciones al agregar ===");
probar("Agregar sin nombre", () =>
  manager.addProduct({ descripcion: "Sin nombre", precio: 10, stock: 1, codigo: "X001" })
);
probar("Agregar con precio como texto", () =>
  manager.addProduct({ nombre: "Monitor", descripcion: "Monitor 24 pulgadas", precio: "200", stock: 5, codigo: "MON001" })
);
probar("Agregar con stock decimal", () =>
  manager.addProduct({ nombre: "Monitor", descripcion: "Monitor 24 pulgadas", precio: 200, stock: 2.5, codigo: "MON001" })
);
probar("Agregar con código repetido", () =>
  manager.addProduct({ nombre: "Teclado 2", descripcion: "Otro teclado", precio: 90, stock: 3, codigo: "TEC001" })
);
probar("Agregar un dato que no es un objeto", () => manager.addProduct("producto"));

console.log("\n=== 7. Estado final ===");
console.log(`Cantidad de productos: ${manager.getProducts().length}`);
console.log(`Próximo ID disponible: ${manager.nextId}`);
