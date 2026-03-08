import React, { useState } from 'react';
import useProductStore from '../../store/productStore';
import useCustomerStore from '../../store/customerStore';
import useSupplierStore from '../../store/supplierStore';
import {
    Plus,
    Edit2,
    Trash2,
    Search,
    Save,
    X,
    Package,
    Users,
    Truck
} from 'lucide-react';

const Master = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useProductStore();
    const { customers, addCustomer, updateCustomer, deleteCustomer } = useCustomerStore();
    const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useSupplierStore();

    const [activeTab, setActiveTab] = useState('products');
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [showForm, setShowForm] = useState(false);

    // Dynamic Form State
    const [formData, setFormData] = useState({});

    // Configuration for each module
    const config = {
        products: {
            title: 'Product Master',
            icon: Package,
            fields: [
                { name: 'name', label: 'Product Name', type: 'text', col: 'col-span-2' },
                { name: 'packing', label: 'Packing', type: 'text' },
                { name: 'mfr', label: 'Manufacturer', type: 'text' },
                { name: 'batch', label: 'Batch (Default)', type: 'text' },
                { name: 'expiry', label: 'Expiry (Default)', type: 'date' },
                { name: 'mrp', label: 'MRP', type: 'number' },
                { name: 'rate', label: 'Rate', type: 'number' },
                { name: 'gst', label: 'GST %', type: 'number' },
                { name: 'stock', label: 'Opening Stock', type: 'number' }
            ],
            data: products,
            add: addProduct,
            update: updateProduct, // (id, data)
            delete: deleteProduct
        },
        customers: {
            title: 'Customer Master',
            icon: Users,
            fields: [
                { name: 'name', label: 'Customer Name', type: 'text', col: 'col-span-2' },
                { name: 'phone', label: 'Phone', type: 'text' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'address', label: 'Address', type: 'text', col: 'col-span-2' },
                { name: 'credit', label: 'Opening Credit', type: 'number' }
            ],
            data: customers,
            add: addCustomer,
            update: updateCustomer,
            delete: deleteCustomer
        },
        suppliers: {
            title: 'Supplier Master',
            icon: Truck,
            fields: [
                { name: 'name', label: 'Supplier Name', type: 'text', col: 'col-span-2' },
                { name: 'contact', label: 'Contact Person', type: 'text' },
                { name: 'phone', label: 'Phone', type: 'text' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'address', label: 'Address', type: 'text', col: 'col-span-2' },
                { name: 'gst', label: 'GST Number', type: 'text' }
            ],
            data: suppliers,
            add: addSupplier,
            update: updateSupplier,
            delete: deleteSupplier
        }
    };

    const currentModule = config[activeTab];

    // Filter Data
    const filteredData = currentModule.data?.filter(item =>
        item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.phone?.includes(searchTerm) ||
        item.batch?.includes(searchTerm)
    ) || [];

    const handleEdit = (item) => {
        setFormData(item);
        setEditId(item.id);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            currentModule.delete(id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic Validation
        if (!formData.name) return alert('Name is required');

        // Parse numbers
        const processedData = { ...formData };
        currentModule.fields.forEach(f => {
            if (f.type === 'number' && processedData[f.name]) {
                processedData[f.name] = parseFloat(processedData[f.name]);
            }
        });

        if (isEditing) {
            currentModule.update(editId, processedData);
            alert('Record Updated Successfully');
        } else {
            currentModule.add(processedData);
            alert('Record Added Successfully');
        }

        // Reset
        setFormData({});
        setIsEditing(false);
        setEditId(null);
        setShowForm(false);
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setFormData({});
        setIsEditing(false);
        setShowForm(false);
        setSearchTerm('');
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Master Data Management</h1>
                <p className="text-slate-500">Configure Products, Suppliers, Customers, and System Settings.</p>
            </div>

            {/* Tabs */}
            <div className="flex bg-white border border-border rounded-xl p-1 w-fit shadow-sm">
                {Object.keys(config).map((tab) => {
                    const TabIcon = config[tab].icon;
                    return (
                        <button
                            key={tab}
                            onClick={() => handleTabChange(tab)}
                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab
                                ? 'bg-primary-600 text-white shadow-md'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                                }`}
                        >
                            <TabIcon className="w-4 h-4 mr-2" />
                            {config[tab].title}
                        </button>
                    )
                })}
            </div>

            {/* Main Content */}
            <div className="bg-white border border-border rounded-xl shadow-sm min-h-[500px] flex flex-col">
                {/* Toolbar */}
                <div className="p-4 border-b border-border flex justify-between items-center gap-4 bg-slate-50/50">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            className="pl-10 pr-4 py-2 w-full border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => {
                            setShowForm(!showForm);
                            setIsEditing(false);
                            setFormData({});
                        }}
                        className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${showForm ? 'bg-slate-200 text-slate-700' : 'bg-primary-600 text-white hover:bg-primary-700'
                            }`}
                    >
                        {showForm ? <X className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                        {showForm ? 'Cancel' : `Add ${activeTab === 'products' ? 'Product' : activeTab === 'suppliers' ? 'Supplier' : 'Customer'}`}
                    </button>
                </div>

                {/* Form Section */}
                {showForm && (
                    <div className="p-6 bg-slate-50 border-b border-border animate-in slide-in-from-top-2 duration-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                            {isEditing ? <Edit2 className="w-4 h-4 mr-2 text-blue-600" /> : <Plus className="w-4 h-4 mr-2 text-green-600" />}
                            {isEditing ? 'Edit Record' : 'Create New Record'}
                        </h3>
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                                {currentModule.fields.map((field) => (
                                    <div key={field.name} className={`${field.col || 'col-span-1'}`}>
                                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                                            {field.label}
                                        </label>
                                        <input
                                            type={field.type}
                                            required={field.name === 'name'} // Basic requirement
                                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-shadow"
                                            value={formData[field.name] || ''}
                                            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 shadow-md flex items-center transition-colors"
                                >
                                    <Save className="w-4 h-4 mr-2" />
                                    {isEditing ? 'Update Record' : 'Save Record'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Table Section */}
                <div className="flex-1 overflow-auto">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="bg-slate-50 text-slate-500 border-b border-border sticky top-0 z-10 shadow-sm">
                            <tr>
                                {currentModule.fields.slice(0, 5).map(f => ( // Show first 5 cols
                                    <th key={f.name} className="px-6 py-3 font-semibold whitespace-nowrap">{f.label}</th>
                                ))}
                                <th className="px-6 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border bg-white">
                            {filteredData.length > 0 ? filteredData.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                                    {currentModule.fields.slice(0, 5).map(f => (
                                        <td key={f.name} className="px-6 py-3 text-slate-700 whitespace-nowrap">
                                            {item[f.name]}
                                        </td>
                                    ))}
                                    <td className="px-6 py-3 text-right whitespace-nowrap">
                                        <div className="flex items-center justify-end gap-2 transition-opacity">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-slate-400">
                                        <div className="flex flex-col items-center gap-2">
                                            <Package className="w-8 h-8 text-slate-300" />
                                            <p>No records found. Click "Add" to create one.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-border bg-slate-50 text-xs text-slate-500 flex justify-between">
                    <span>Showing {filteredData.length} records</span>
                    <span>System Ready</span>
                </div>
            </div>
        </div>
    );
};

export default Master;
