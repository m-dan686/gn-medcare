import React, { useState } from 'react';
import useCustomerStore from '../../store/customerStore';
import DeliveryStatusBadge from '../../components/customer/DeliveryStatusBadge';
import DataTable from '../../components/tables/DataTable';
import Button from '../../components/ui/Button';

const DeliveryTracking = () => {
    const { deliveries, updateDeliveryStatus } = useCustomerStore();
    const [filter, setFilter] = useState('All');

    const filteredDeliveries = filter === 'All' ? deliveries : deliveries.filter(d => d.status === filter);

    const columns = [
        { key: 'id', label: 'Order ID' },
        { key: 'customer', label: 'Customer' },
        { key: 'amount', label: 'Amount', render: (row) => `₹${row.amount}` },
        { key: 'status', label: 'Status', render: (row) => <DeliveryStatusBadge status={row.status} /> },
        {
            key: 'action',
            label: 'Update Status',
            render: (row) => (
                <select
                    value={row.status}
                    onChange={(e) => updateDeliveryStatus(row.id, e.target.value)}
                    className="block rounded-md border-gray-300 py-1 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                >
                    <option value="Processing">Processing</option>
                    <option value="Received">Received</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Delivery Tracking</h1>

            <div className="flex space-x-2">
                {['All', 'Processing', 'Received', 'Delivered', 'Cancelled'].map(status => (
                    <Button
                        key={status}
                        variant={filter === status ? 'primary' : 'outline'}
                        onClick={() => setFilter(status)}
                        size="sm"
                    >
                        {status}
                    </Button>
                ))}
            </div>

            <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
                <DataTable columns={columns} data={filteredDeliveries} />
            </div>
        </div>
    );
};

export default DeliveryTracking;
