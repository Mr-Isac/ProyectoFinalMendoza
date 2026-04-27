let productos = []
let carrito = []
let total = 0

const contenedor = document.getElementById("productos")
const carritoHTML = document.getElementById("carrito")
const totalHTML = document.getElementById("total")
const botonFinalizar = document.getElementById("finalizar")

// cargar productos desde JSON
fetch("data/productos.json")
  .then(res => res.json())
  .then(data => {
    productos = data
    mostrarProductos()
  })

// cargar carrito desde localStorage
let carritoGuardado = JSON.parse(localStorage.getItem("carrito"))

if(carritoGuardado){
  carrito = carritoGuardado
  calcularTotal()
  renderizarCarrito()
}

// mostrar productos
function mostrarProductos(){

  productos.forEach(producto => {

    const div = document.createElement("div")
    div.className = "producto"

    div.innerHTML = `
      <p>${producto.nombre} - $${producto.precio}</p>
      <button>Agregar</button>
    `

    const boton = div.querySelector("button")

    boton.addEventListener("click", () => {
      agregarAlCarrito(producto)
    })

    contenedor.appendChild(div)

  })

}

// agregar al carrito
function agregarAlCarrito(producto){

  let existe = carrito.find(p => p.id === producto.id)

  if(existe){
    existe.cantidad++
  } else {
    carrito.push({ ...producto, cantidad: 1 })
  }

  calcularTotal()
  renderizarCarrito()

  localStorage.setItem("carrito", JSON.stringify(carrito))
}

// calcular total
function calcularTotal(){
  total = 0

  carrito.forEach(p => {
    total += p.precio * p.cantidad
  })

  totalHTML.innerText = total
}

// mostrar carrito
function renderizarCarrito(){

  carritoHTML.innerHTML = ""

  carrito.forEach(producto => {

    const li = document.createElement("li")

    li.innerText = `${producto.nombre} x${producto.cantidad} - $${producto.precio * producto.cantidad}`

    carritoHTML.appendChild(li)

  })

}

// finalizar compra
botonFinalizar.addEventListener("click", () => {

  if(carrito.length === 0){
    Swal.fire("Carrito vacío")
    return
  }

  Swal.fire({
    title: "Compra realizada",
    text: "Gracias por tu compra",
    icon: "success"
  })

  carrito = []
  total = 0

  carritoHTML.innerHTML = ""
  totalHTML.innerText = 0

  localStorage.removeItem("carrito")
})