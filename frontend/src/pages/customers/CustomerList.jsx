import React from 'react';
import useCustomerStore from '../../store/customerStore';
import DataTable from '../../components/tables/DataTable';
import { Plus } from 'lucide-react';

const CustomerList = () => {
    const { customers } = useCustomerStore();

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'phone', label: 'Phone' },
        { key: 'email', label: 'Email' },
        { key: 'credit', label: 'Credit Balance', render: (row) => row.credit > 0 ? <span className="text-red-600 font-medium">₹{row.credit}</span> : <span className="text-green-600">₹{row.credit}</span> },
        { key: 'actions', label: '', render: () => <button className="text-blue-600">View Details</button> }
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
                <button className="flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
                    <Plus className="mr-2 h-4 w-4" />
                    New Customer
                </button>
            </div>

            <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
                <DataTable columns={columns} data={customers} />
            </div>
        </div>
    );
};

export default CustomerList;
