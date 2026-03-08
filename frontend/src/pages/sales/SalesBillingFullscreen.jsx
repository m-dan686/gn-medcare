import React from 'react';
import FullscreenLayout from '../../components/layout/FullscreenLayout';
import SalesBilling from './SalesBilling';

const SalesBillingFullscreen = () => {
    return (
        <FullscreenLayout title="Sales Billing">
            <SalesBilling />
        </FullscreenLayout>
    );
};

export default SalesBillingFullscreen;
