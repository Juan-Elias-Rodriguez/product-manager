// ProductManager.js
// Clase que administra una lista de productos en memoria.
// Aplica POO, IDs autoincrementales, validaciones y manejo de errores con throw.

class ProductManager {
  // Campos obligatorios al agregar un producto
  static CAMPOS_OBLIGATORIOS = ["nombre", "descripcion", "precio", "stock", "codigo"];

  constructor() {
    this.products = []; // arreglo donde se guardan los productos
    this.nextId = 1; // contador de IDs autoincrementales
  }

  // Valida los datos de un producto. Lanza un error si algo no es válido.
  // Con parcial = true solo valida los campos recibidos (se usa al actualizar).
  validarProducto(datos, parcial = false) {
    if (typeof datos !== "object" || datos === null || Array.isArray(datos)) {
      throw new Error("Los datos del producto deben ser un objeto.");
    }

    if (!parcial) {
      for (const campo of ProductManager.CAMPOS_OBLIGATORIOS) {
        if (datos[campo] === undefined || datos[campo] === null || datos[campo] === "") {
          throw new Error(`Falta el campo obligatorio: ${campo}.`);
        }
      }
    }

    if (datos.nombre !== undefined && (typeof datos.nombre !== "string" || datos.nombre.trim() === "")) {
      throw new Error("El nombre debe ser un texto no vacío.");
    }
    if (datos.descripcion !== undefined && (typeof datos.descripcion !== "string" || datos.descripcion.trim() === "")) {
      throw new Error("La descripción debe ser un texto no vacío.");
    }
    if (datos.codigo !== undefined && (typeof datos.codigo !== "string" || datos.codigo.trim() === "")) {
      throw new Error("El código debe ser un texto no vacío.");
    }
    if (datos.precio !== undefined && (typeof datos.precio !== "number" || Number.isNaN(datos.precio) || datos.precio <= 0)) {
      throw new Error(`Precio inválido: se recibió ${String(datos.precio)} (${typeof datos.precio}). Debe ser un número positivo.`);
    }
    if (datos.stock !== undefined && (!Number.isInteger(datos.stock) || datos.stock < 0)) {
      throw new Error(`Stock inválido: se recibió ${String(datos.stock)}. Debe ser un entero mayor o igual a 0.`);
    }
  }

  // Agrega un producto nuevo y devuelve el producto creado (con su ID)
  addProduct(datos) {
    this.validarProducto(datos);

    const codigoRepetido = this.products.some((producto) => producto.codigo === datos.codigo);
    if (codigoRepetido) {
      throw new Error(`Ya existe un producto con el código ${datos.codigo}.`);
    }

    const nuevoProducto = {
      id: this.nextId,
      nombre: datos.nombre,
      descripcion: datos.descripcion,
      precio: datos.precio,
      stock: datos.stock,
      codigo: datos.codigo,
    };

    this.products.push(nuevoProducto);
    this.nextId++; // el próximo producto tendrá un ID más
    return nuevoProducto;
  }

  // Devuelve una copia de todos los productos
  getProducts() {
    return [...this.products];
  }

  // Busca un producto por ID. Lanza un error si no existe.
  getProductById(id) {
    const producto = this.products.find((item) => item.id === id);
    if (!producto) {
      throw new Error(`No se encontró un producto con id ${id}.`);
    }
    return producto;
  }

  // Actualiza campos de un producto existente. El ID no se puede modificar.
  updateProduct(id, cambios) {
    const producto = this.getProductById(id); // lanza error si no existe

    this.validarProducto(cambios, true);

    if (cambios.id !== undefined) {
      throw new Error("El id de un producto no se puede modificar.");
    }

    const camposPermitidos = ProductManager.CAMPOS_OBLIGATORIOS;
    for (const campo of Object.keys(cambios)) {
      if (!camposPermitidos.includes(campo)) {
        throw new Error(`El campo ${campo} no existe en un producto.`);
      }
    }

    if (cambios.codigo !== undefined) {
      const codigoRepetido = this.products.some(
        (item) => item.codigo === cambios.codigo && item.id !== id
      );
      if (codigoRepetido) {
        throw new Error(`Ya existe un producto con el código ${cambios.codigo}.`);
      }
    }

    Object.assign(producto, cambios);
    return producto;
  }
}

module.exports = ProductManager;
