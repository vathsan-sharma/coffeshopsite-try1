import Image from 'next/image'

interface ProductCardProps {
  id: string
  name: string
  price: number
  description: string
  image: string
  tags?: string[]
  seasonal?: boolean
}

const ProductCard = ({ id, name, price, description, image, tags = [], seasonal = false }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {seasonal && (
          <div className="absolute top-2 right-2 bg-warm-amber text-white px-2 py-1 rounded-md text-xs font-semibold">
            Seasonal
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-lg text-coffee-brown">{name}</h3>
          <span className="font-display text-warm-amber font-semibold">${price.toFixed(2)}</span>
        </div>
        
        <p className="text-neutral-text/80 text-sm mb-3 line-clamp-2">{description}</p>
        
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="bg-cream text-coffee-brown/70 text-xs px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <button className="w-full btn-outline text-sm py-2">
          View Details
        </button>
      </div>
    </div>
  )
}

export default ProductCard