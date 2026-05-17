<?php

namespace App\Filament\Widgets;

use App\Models\Order;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends BaseWidget
{
    protected function getStats(): array
    {
        $revenue = Order::where('order_status', 'completed')->sum('total');
        $orderCount = Order::where('order_status', 'completed')->count();
        $avgValue = $orderCount > 0 ? $revenue / $orderCount : 0;
        
        $pendingCount = Order::where('order_status', 'pending')->count();

        return [
            Stat::make('Total Pendapatan', 'Rp ' . number_format($revenue, 0, ',', '.'))
                ->description('Pendapatan dari pesanan selesai')
                ->descriptionIcon('heroicon-m-banknotes')
                ->color('success'),
            Stat::make('Pesanan Sukses', $orderCount . ' Transaksi')
                ->description('Total order diselesaikan')
                ->descriptionIcon('heroicon-m-check-circle')
                ->color('info'),
            Stat::make('Rata-rata Pembelian', 'Rp ' . number_format($avgValue, 0, ',', '.'))
                ->description('Average Order Value (AOV)')
                ->descriptionIcon('heroicon-m-calculator')
                ->color('warning'),
            Stat::make('Pesanan Baru', $pendingCount . ' Order')
                ->description('Pesanan pending butuh diproses')
                ->descriptionIcon('heroicon-m-bell')
                ->color($pendingCount > 0 ? 'danger' : 'success'),
        ];
    }
}
