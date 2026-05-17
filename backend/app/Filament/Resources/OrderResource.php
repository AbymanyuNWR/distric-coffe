<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OrderResource\Pages;
use App\Filament\Resources\OrderResource\RelationManagers;
use App\Models\Order;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class OrderResource extends Resource
{
    protected static ?string $model = Order::class;

    protected static ?string $navigationIcon = 'heroicon-o-shopping-cart';
    protected static ?string $navigationGroup = 'Transaksi';
    protected static ?string $modelLabel = 'Pesanan Masuk';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make('Informasi Pesanan & Status')
                            ->schema([
                                Forms\Components\TextInput::make('order_code')
                                    ->label('Kode Order')
                                    ->disabled()
                                    ->required(),
                                Forms\Components\Select::make('order_status')
                                    ->label('Status Pesanan')
                                    ->options([
                                        'pending' => 'Pending (Baru Masuk)',
                                        'waiting_confirmation' => 'Menunggu Konfirmasi',
                                        'confirmed' => 'Dikonfirmasi',
                                        'preparing' => 'Sedang Disiapkan',
                                        'ready' => 'Siap Diambil / Dikirim',
                                        'completed' => 'Selesai',
                                        'cancelled' => 'Dibatalkan',
                                    ])
                                    ->required()
                                    ->default('pending'),
                                Forms\Components\Select::make('payment_method')
                                    ->label('Metode Bayar')
                                    ->options([
                                        'qris' => 'QRIS (Bayar Instan)',
                                        'transfer' => 'Transfer Bank',
                                        'cash' => 'Bayar di Tempat',
                                    ])
                                    ->required(),
                                Forms\Components\Select::make('payment_status')
                                    ->label('Status Bayar')
                                    ->options([
                                        'unpaid' => 'Belum Lunas (Unpaid)',
                                        'paid' => 'Lunas (Paid)',
                                        'cancelled' => 'Batal (Cancelled)',
                                    ])
                                    ->required()
                                    ->default('unpaid'),
                            ])->columns(2),

                        Forms\Components\Section::make('Ulasan Keranjang Belanja')
                            ->schema([
                                Forms\Components\Repeater::make('items')
                                    ->relationship('items')
                                    ->schema([
                                        Forms\Components\TextInput::make('product_name_snapshot')
                                            ->label('Menu')
                                            ->disabled()
                                            ->columnSpan(2),
                                        Forms\Components\TextInput::make('variant_name')
                                            ->label('Ukuran')
                                            ->disabled(),
                                        Forms\Components\TextInput::make('sugar_level')
                                            ->label('Gula')
                                            ->disabled(),
                                        Forms\Components\TextInput::make('ice_level')
                                            ->label('Es')
                                            ->disabled(),
                                        Forms\Components\TextInput::make('quantity')
                                            ->label('Jumlah')
                                            ->disabled(),
                                        Forms\Components\TextInput::make('price')
                                            ->label('Harga Satuan')
                                            ->numeric()
                                            ->prefix('Rp')
                                            ->disabled(),
                                        Forms\Components\TextInput::make('subtotal')
                                            ->label('Subtotal')
                                            ->numeric()
                                            ->prefix('Rp')
                                            ->disabled(),
                                        Forms\Components\Textarea::make('note')
                                            ->label('Catatan Item')
                                            ->disabled()
                                            ->columnSpanFull(),
                                        Forms\Components\Repeater::make('addons')
                                            ->relationship('addons')
                                            ->schema([
                                                Forms\Components\TextInput::make('addon_name_snapshot')
                                                    ->label('Topping/Addon')
                                                    ->disabled(),
                                                Forms\Components\TextInput::make('price')
                                                    ->label('Harga Addon')
                                                    ->prefix('Rp')
                                                    ->disabled(),
                                            ])
                                            ->columns(2)
                                            ->disabled()
                                            ->columnSpanFull()
                                            ->hidden(fn ($state) => empty($state)),
                                    ])
                                    ->columns(4)
                                    ->disabled()
                                    ->columnSpanFull(),
                            ]),
                    ])
                    ->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make('Pelanggan & Pengiriman')
                            ->schema([
                                Forms\Components\TextInput::make('customer_name')
                                    ->label('Nama Lengkap')
                                    ->required(),
                                Forms\Components\TextInput::make('customer_phone')
                                    ->label('Nomor WhatsApp')
                                    ->required(),
                                Forms\Components\Select::make('order_type')
                                    ->label('Metode')
                                    ->options([
                                        'pickup' => 'Ambil Sendiri (Pickup)',
                                        'delivery' => 'Kirim Ke Rumah (Delivery)',
                                        'dine_in' => 'Makan di Tempat (Dine In)',
                                    ])
                                    ->required()
                                    ->disabled(),
                                Forms\Components\TextInput::make('pickup_time')
                                    ->label('Jam Ambil')
                                    ->disabled(),
                                Forms\Components\TextInput::make('dine_in_time')
                                    ->label('Jam Dine In')
                                    ->disabled(),
                                Forms\Components\TextInput::make('people_count')
                                    ->label('Jumlah Orang')
                                    ->numeric()
                                    ->disabled(),
                                Forms\Components\Textarea::make('delivery_address')
                                    ->label('Alamat Kirim')
                                    ->disabled()
                                    ->columnSpanFull(),
                                Forms\Components\Textarea::make('note')
                                    ->label('Catatan Tambahan')
                                    ->disabled()
                                    ->columnSpanFull(),
                            ])->columns(1),

                        Forms\Components\Section::make('Ringkasan Pembayaran')
                            ->schema([
                                Forms\Components\TextInput::make('subtotal')
                                    ->label('Subtotal Belanja')
                                    ->prefix('Rp')
                                    ->disabled(),
                                Forms\Components\TextInput::make('promo_code')
                                    ->label('Kupon Terpasang')
                                    ->disabled(),
                                Forms\Components\TextInput::make('discount')
                                    ->label('Diskon Kupon')
                                    ->prefix('- Rp')
                                    ->disabled(),
                                Forms\Components\TextInput::make('total')
                                    ->label('TOTAL AKHIR')
                                    ->prefix('Rp')
                                    ->disabled()
                                    ->extraInputAttributes(['class' => 'font-bold text-success-600']),
                            ])->columns(1),
                    ])
                    ->columnSpan(['lg' => 1]),
            ])->columns(3);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('order_code')
                    ->label('Kode Order')
                    ->badge()
                    ->color('info')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('customer_name')
                    ->label('Nama')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('order_type')
                    ->label('Metode')
                    ->badge()
                    ->color(fn (string $state): string => [
                        'pickup' => 'success',
                        'delivery' => 'warning',
                        'dine_in' => 'danger'
                    ][$state] ?? 'primary')
                    ->formatStateUsing(fn (string $state): string => [
                        'pickup' => 'Pickup',
                        'delivery' => 'Delivery',
                        'dine_in' => 'Dine In'
                    ][$state] ?? $state)
                    ->sortable(),
                Tables\Columns\TextColumn::make('total')
                    ->label('Total Bayar')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\SelectColumn::make('order_status')
                    ->label('Status Order')
                    ->options([
                        'pending' => 'Pending',
                        'waiting_confirmation' => 'Waiting Conf',
                        'confirmed' => 'Confirmed',
                        'preparing' => 'Preparing',
                        'ready' => 'Ready',
                        'completed' => 'Completed',
                        'cancelled' => 'Cancelled',
                    ])
                    ->sortable(),
                Tables\Columns\SelectColumn::make('payment_status')
                    ->label('Status Bayar')
                    ->options([
                        'unpaid' => 'Unpaid',
                        'paid' => 'Paid',
                        'cancelled' => 'Cancelled',
                    ])
                    ->sortable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Waktu Order')
                    ->dateTime()
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('order_type')
                    ->label('Metode Pesanan')
                    ->options([
                        'pickup' => 'Pickup',
                        'delivery' => 'Delivery',
                        'dine_in' => 'Dine In',
                    ]),
                Tables\Filters\SelectFilter::make('order_status')
                    ->label('Status Pesanan')
                    ->options([
                        'pending' => 'Pending',
                        'waiting_confirmation' => 'Waiting Confirmation',
                        'confirmed' => 'Confirmed',
                        'preparing' => 'Preparing',
                        'ready' => 'Ready',
                        'completed' => 'Completed',
                        'cancelled' => 'Cancelled',
                    ]),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->emptyStateActions([
                //
            ]);
    }
    
    public static function getRelations(): array
    {
        return [
            //
        ];
    }
    
    public static function getPages(): array
    {
        return [
            'index' => Pages\ListOrders::route('/'),
            'create' => Pages\CreateOrder::route('/create'),
            'edit' => Pages\EditOrder::route('/{record}/edit'),
        ];
    }    
}
