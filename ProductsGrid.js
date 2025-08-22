"use client";

import { useEffect, useState } from "react";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct,
} from "@/lib/api/products";
import CustomModal from "@/components/ui/CustomModal";
import ProductForm from "@/components/products/ProductsForm";
import DeleteProduct from "@/components/products/ProductsDelete";

export default function ProductsGrid() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isProductModalFormOpen, setIsProductModalFormOpen] = useState(false);
  const [isUpdateProductModalOpen, setIsUpdateProductModalOpen] =
    useState(false);
  const [isDeleteProductModalOpen, setIsDeleteProductModalOpen] =
    useState(false);

  const [formData, setFormData] = useState(initialFormState());
  const [selectedProduct, setSelectedProduct] = useState(null);

  function initialFormState() {
    return {
      product_name: "",
      description: "",
      price: "",
      category: "",
      img_url: "",
      is_available: true,
    };
  }

  const resetState = () => {
    setSelectedProduct(null);
    setFormData(initialFormState());
  };

  const closeAllModals = () => {
    setIsProductModalFormOpen(false);
    setIsUpdateProductModalOpen(false);
    setIsDeleteProductModalOpen(false);
    resetState();
  };

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setProducts(data?.data || []);
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const addProduct = async () => {
    try {
      await createProduct(formData);
      await loadProducts();
      closeAllModals();
    } catch (err) {
      console.error("Failed to create product:", err);
    }
  };

  const handleUpdateProduct = async () => {
    if (!selectedProduct) return;
    try {
      await updateProduct(selectedProduct.id, formData);
      await loadProducts();
      closeAllModals();
    } catch (err) {
      console.error("Failed to update product:", err);
    }
  };

  const handleDeleteProduct = async () => {
    if (!selectedProduct) return;
    try {
      await deleteProduct(selectedProduct.id);
      await loadProducts();
      closeAllModals();
    } catch (err) {
      console.error("Failed to delete product:", err);
    }
  };

  const openAddModal = () => {
    resetState();
    setIsProductModalFormOpen(true);
  };

  const openUpdateModal = (product) => {
    setSelectedProduct(product);
    setFormData(product);
    setIsUpdateProductModalOpen(true);
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setIsDeleteProductModalOpen(true);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-700">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto"></div>
          <p className="mt-4 text-sm">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200 shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500 drop-shadow-sm">
          MARKET
        </h1>
        <button
          onClick={openAddModal}
          aria-label="Add new product"
          className="group relative w-12 h-12 flex items-center justify-center bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full shadow-lg text-white text-2xl font-bold hover:scale-110 transition-transform"
        >
          +
          <span className="absolute top-1/2 right-full mr-3 -translate-y-1/2 whitespace-nowrap rounded bg-violet-700 px-3 py-1 text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Add new product
          </span>
        </button>
      </header>

      {/* Product Grid */}
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 px-4 pb-20 pt-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer overflow-hidden"
              >
                {/* Image */}
                <div className="relative w-full h-52 bg-gray-100 overflow-hidden">
                  <img
                    src={product.img_url}
                    alt={product.product_name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    onError={(e) =>
                      (e.target.src =
                        "https://via.placeholder.com/300x200?text=No+Image")
                    }
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 truncate group-hover:text-violet-600 transition">
                    {product.product_name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex justify-between items-center mb-5">
                    <span className="text-xs bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-3 py-1 rounded-full shadow-sm">
                      {product.category}
                    </span>
                    <span className="text-lg font-extrabold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent drop-shadow-sm">
                      ${product.price}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => openDeleteModal(product)}
                      className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-sm py-2 px-3 rounded-xl shadow-md transition"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => openUpdateModal(product)}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white text-sm py-2 px-3 rounded-xl shadow-md transition"
                    >
                      Update
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modals */}
        <CustomModal
          label="Add new product"
          isOpen={isProductModalFormOpen}
          onClose={closeAllModals}
          content={
            <ProductForm
              formData={formData}
              setFormData={setFormData}
              onClick={addProduct}
              onClose={closeAllModals}
            />
          }
        />

        <CustomModal
          label="Update product"
          isOpen={isUpdateProductModalOpen}
          onClose={closeAllModals}
          content={
            <ProductForm
              formData={formData}
              setFormData={setFormData}
              onClick={handleUpdateProduct}
              onClose={closeAllModals}
            />
          }
        />

        <CustomModal
          label="Confirm Delete"
          isOpen={isDeleteProductModalOpen}
          onClose={closeAllModals}
          content={
            <DeleteProduct
              productName={selectedProduct?.product_name}
              onConfirm={handleDeleteProduct}
              onCancel={closeAllModals}
            />
          }
        />
      </main>
    </>
  );
}