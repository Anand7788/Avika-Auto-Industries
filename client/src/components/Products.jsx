import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const products = [
  {
    id: 1,
    images: ["/Products/Jig-fixtures.jpeg", "/Products/jig-fixtures-2.jpeg"],
  },
  {
    id: 2,
    images: ["/Products/fixtures.jpeg", "/Products/jig-fixtures-3.jpeg"],
  },
  {
    id: 3,
    images: ["/Products/magnetic-fixtures.jpeg"],
  },
  {
    id: 4,
    images: ["/Products/jig-fixtures-5.jpeg"],
  }
];

const Products = () => {
    return (
        <section id="products" className="py-16 bg-slate-50">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Section Header */}
                <div className="mb-10 text-center">
                    <span className="text-orange-500 font-semibold tracking-widest text-xs uppercase">
                        Our Products
                    </span>
                    <h2 className="text-3xl font-bold mt-2 mb-4 tracking-tight text-slate-900">
                        Precision Engineering Excellence
                    </h2>
                    <div className="w-16 h-1 bg-orange-500 rounded-full mx-auto" />
                </div>

                {/* Grid Layout - 2 Columns (Matching Services) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ProductCard = ({ product }) => {
    const [index, setIndex] = useState(0);
    const hasMultiple = product.images.length > 1;

    useEffect(() => {
        if (!hasMultiple) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % product.images.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [hasMultiple, product.images.length]);

    return (
        <motion.div 
            whileHover={{ y: -8 }}
            className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md flex flex-col h-[400px] transition-shadow duration-300 hover:shadow-xl"
        >
            {/* Image Container - Matching Services Height */}
            <div className="relative h-full w-full overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={index}
                        src={product.images[index]}
                        alt="Product"
                        initial={{ opacity: 0, scale: 1.15 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ 
                            opacity: { duration: 0.8 },
                            scale: { duration: 4, ease: "linear" } 
                        }}
                        className="absolute inset-0 w-full h-full object-fill group-hover:scale-105 transition-transform duration-500"
                    />
                </AnimatePresence>

                {/* Carousel Navigation dots */}
                {hasMultiple && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                        {product.images.map((_, i) => (
                            <div 
                                key={i}
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === index ? 'bg-orange-500 w-4' : 'bg-white/30'}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Products;
