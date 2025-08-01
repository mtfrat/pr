// Datos de productos para la tienda de alta costura
export const products = [
  // VESTIDOS LARGOS
  {
    id: 1,
    name: "Vestido Elegancia",
    category: "vestidos-largos",
    price: 85000,
    colors: ["Negro", "Azul Marino", "Bordo"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1566479179817-c0e0adc53e94?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Vestido largo de alta costura con detalles bordados a mano. Perfecto para eventos especiales y ceremonias.",
    featured: true
  },
  {
    id: 2,
    name: "Vestido Aurora",
    category: "vestidos-largos",
    price: 92000,
    colors: ["Crema", "Rosa Palo", "Champagne"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Vestido largo con caída fluida y detalles en pedrería. Diseñado para destacar la elegancia femenina.",
    featured: true
  },
  {
    id: 3,
    name: "Vestido Celestial",
    category: "vestidos-largos",
    price: 78000,
    colors: ["Azul Celeste", "Lavanda", "Mint"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1571513800374-df1bbe650e56?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Vestido largo con detalles de encaje y corte princesa. Ideal para bodas y eventos de gala."
  },

  // VESTIDOS CORTOS
  {
    id: 4,
    name: "Vestido Sofía",
    category: "vestidos-cortos",
    price: 58000,
    colors: ["Negro", "Blanco", "Rojo"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Vestido corto con silueta A-line. Perfecto para cócteles y eventos de día.",
    featured: true
  },
  {
    id: 5,
    name: "Vestido Luna",
    category: "vestidos-cortos",
    price: 62000,
    colors: ["Rosa", "Coral", "Amarillo"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Vestido corto con vuelo y detalles florales bordados. Ideal para primavera y verano."
  },
  {
    id: 6,
    name: "Vestido Estrella",
    category: "vestidos-cortos",
    price: 65000,
    colors: ["Negro", "Plateado", "Dorado"],
    sizes: ["S", "M", "L"],
    image: "https://images.unsplash.com/photo-1566479179817-c0e0adc53e94?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Vestido corto con lentejuelas y corte moderno. Perfecto para fiestas nocturnas."
  },

  // TOPS
  {
    id: 7,
    name: "Top Glamour",
    category: "tops",
    price: 35000,
    colors: ["Negro", "Blanco", "Nude"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Top elegante con detalles de encaje. Ideal para combinar con faldas o pantalones.",
    featured: true
  },
  {
    id: 8,
    name: "Top Cristal",
    category: "tops",
    price: 42000,
    colors: ["Plateado", "Dorado", "Bronce"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Top con aplicaciones de cristales. Perfecto para looks de noche y eventos especiales."
  },
  {
    id: 9,
    name: "Top Seda",
    category: "tops",
    price: 38000,
    colors: ["Ivory", "Rosa Palo", "Lavanda"],
    sizes: ["S", "M", "L"],
    image: "https://images.unsplash.com/photo-1583846112692-cd2c0138f6a6?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Top de seda natural con caída fluida. Elegancia y comodidad en una sola prenda."
  },

  // FALDAS
  {
    id: 10,
    name: "Falda Princesa",
    category: "faldas",
    price: 48000,
    colors: ["Negro", "Azul Marino", "Gris"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Falda midi con vuelo y cintura alta. Clásica y versátil para múltiples ocasiones."
  },
  {
    id: 11,
    name: "Falda Sirena",
    category: "faldas",
    price: 52000,
    colors: ["Negro", "Rojo", "Emerald"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Falda con corte sirena que realza la silueta. Perfecta para eventos elegantes.",
    featured: true
  },
  {
    id: 12,
    name: "Falda Plisada",
    category: "faldas",
    price: 45000,
    colors: ["Crema", "Rosa", "Mint"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&h=600&fit=crop&crop=center&q=80",
    description: "Falda plisada con movimiento y elegancia. Ideal para looks románticos y femeninos."
  }
]

export const categories = [
  {
    id: "vestidos-largos",
    name: "Vestidos Largos",
    description: "Elegancia máxima para eventos especiales"
  },
  {
    id: "vestidos-cortos", 
    name: "Vestidos Cortos",
    description: "Sofisticación para cada ocasión"
  },
  {
    id: "tops",
    name: "Tops",
    description: "Piezas versátiles de alta costura"
  },
  {
    id: "faldas",
    name: "Faldas", 
    description: "Feminidad y estilo en cada diseño"
  }
]

export const featuredProducts = products.filter(product => product.featured)

export const getProductsByCategory = (categoryId) => {
  return products.filter(product => product.category === categoryId)
}

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id))
}
