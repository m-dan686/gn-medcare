import React from 'react';
import useProductStore from '../../store/productStore';
import DataTable from '../../components/tables/DataTable';
import { Plus } from 'lucide-react';

const ProductList = () => {
    const { products, deleteProduct } = useProductStore();

    const handleEdit = (product) => {
        alert(`Edit ${product.name}`);
    };

    const handleDelete = (product) => {
        if (confirm(`Are you sure you want to delete ${product.name}?`)) {
            deleteProduct(product.id);
        }
    };

    const columns = [
        { key: 'name', label: 'Product Name' },
        { key: 'batch', label: 'Batch ID' },
        { key: 'expiry', label: 'Expiry Date', render: (row) => <span className={new Date(row.expiry) < new Date() ? 'text-red-500 font-bold' : ''}>{row.expiry}</span> },
        { key: 'stock', label: 'Stock', render: (row) => <span className={row.stock < 10 ? 'text-red-600 font-bold' : 'text-gray-900'}>{row.stock}</span> },
        { key: 'mrp', label: 'MRP', render: (row) => `₹${row.mrp}` },
        { key: 'rate', label: 'Rate', render: (row) => `₹${row.rate}` },
        { key: 'gst', label: 'GST %', render: (row) => `${row.gst}%` },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Product Inventory</h1>
                    <p className="text-gray-500">Manage your pharmacy stock</p>
                </div>
                <button className="flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Product
                </button>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm border border-gray-100">
                {/* Filters could go here */}
                <DataTable
                    columns={columns}
                    data={products}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
};

export default ProductList;
