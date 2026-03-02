export const MENUS = [
    {
        title: 'Purchase',
        role: 'admin',
        path: '/purchase', // Added base path for active detection
        items: [
            { label: 'Purchase Create', path: '/purchase/create', role: 'admin' },
            { label: 'Purchase View/Update', path: '/purchase/view', role: 'admin' }
        ]
    },
    {
        title: 'Sales',
        role: 'all',
        path: '/sales',
        items: [
            { label: 'Bill Entry', path: '/sales/bill-entry', role: 'all' },
            { label: 'Bill Update/Display', path: '/sales/bill-update', role: 'all' }
        ]
    },
    {
        title: 'Finance',
        role: 'all',
        path: '/finance',
        items: [
            { label: 'Credit Entry', path: '/finance/credit-entry', role: 'admin' },
            { label: 'Debit Entry', path: '/finance/debit-entry', role: 'all' },
            { label: 'Collection BeatWise', path: '/finance/collection-beatwise', role: 'admin' },
            { label: 'Collection Report', path: '/finance/collection-report', role: 'all' }
        ]
    },
    {
        title: 'Master',
        role: 'all',
        path: '/master',
        items: [
            { label: 'Customer Create', path: '/master/customer-create', role: 'all' },
            { label: 'Customer View/Update', path: '/master/customer-view', role: 'all' },
            { label: 'Salesman Create', path: '/master/salesman-create', role: 'admin' },
            { label: 'Salesman Master', path: '/master/salesman-view', role: 'admin' },
            { label: 'Beat Create', path: '/master/beat-create', role: 'admin' },
            { label: 'Beat View/Update', path: '/master/beat-view', role: 'admin' }
        ]
    }
];
