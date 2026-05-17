<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProductResource\Pages;
use App\Filament\Resources\ProductResource\RelationManagers;
use App\Models\Product;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class ProductResource extends Resource
{
    protected static ?string $model = Product::class;

    protected static ?string $navigationIcon = 'heroicon-o-gift';
    protected static ?string $navigationGroup = 'Produk & Menu';
    protected static ?string $modelLabel = 'Daftar Menu';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Tabs::make('Produk')
                    ->tabs([
                        Forms\Components\Tabs\Tab::make('Detail Utama')
                            ->schema([
                                Forms\Components\Select::make('category_id')
                                    ->label('Kategori Menu')
                                    ->relationship('category', 'name')
                                    ->required()
                                    ->searchable()
                                    ->preload(),
                                Forms\Components\TextInput::make('name')
                                    ->label('Nama Produk')
                                    ->required()
                                    ->maxLength(255)
                                    ->live(onBlur: true)
                                    ->afterStateUpdated(fn (string $operation, $state, Forms\Set $set) => $operation === 'create' ? $set('slug', \Illuminate\Support\Str::slug($state)) : null),
                                Forms\Components\TextInput::make('slug')
                                    ->label('Slug URL')
                                    ->required()
                                    ->maxLength(255)
                                    ->unique(Product::class, 'slug', ignoreRecord: true),
                                Forms\Components\TextInput::make('base_price')
                                    ->label('Harga Dasar (Rp)')
                                    ->numeric()
                                    ->prefix('Rp')
                                    ->required()
                                    ->default(0),
                                Forms\Components\TextInput::make('badge')
                                    ->label('Label/Badge Produk')
                                    ->placeholder('e.g. Best Seller, New, Promo')
                                    ->maxLength(255),
                                Forms\Components\Select::make('stock_status')
                                    ->label('Status Stok')
                                    ->options([
                                        'available' => 'Tersedia (Available)',
                                        'sold_out' => 'Habis (Sold Out)',
                                    ])
                                    ->required()
                                    ->default('available'),
                                Forms\Components\Select::make('status')
                                    ->label('Status Tampil')
                                    ->options([
                                        'published' => 'Dipublikasikan (Published)',
                                        'draft' => 'Draft',
                                        'hidden' => 'Disembunyikan (Hidden)',
                                    ])
                                    ->required()
                                    ->default('published'),
                                Forms\Components\TextInput::make('sort_order')
                                    ->label('Urutan Tampil')
                                    ->numeric()
                                    ->default(0),
                                Forms\Components\FileUpload::make('image')
                                    ->label('Foto Produk')
                                    ->image()
                                    ->directory('products')
                                    ->columnSpanFull(),
                                Forms\Components\Textarea::make('short_description')
                                    ->label('Deskripsi Pendek')
                                    ->maxLength(255)
                                    ->columnSpanFull(),
                                Forms\Components\RichEditor::make('description')
                                    ->label('Deskripsi Lengkap')
                                    ->maxLength(65535)
                                    ->columnSpanFull(),
                            ])->columns(2),

                        Forms\Components\Tabs\Tab::make('Varian Ukuran / Harga')
                            ->schema([
                                Forms\Components\Repeater::make('variants')
                                    ->relationship('variants')
                                    ->schema([
                                        Forms\Components\TextInput::make('name')
                                            ->label('Nama Varian (misal: Small, Medium, Large)')
                                            ->required()
                                            ->maxLength(255),
                                        Forms\Components\TextInput::make('price')
                                            ->label('Harga Varian Mutlak (Rp)')
                                            ->numeric()
                                            ->prefix('Rp')
                                            ->required(),
                                        Forms\Components\TextInput::make('additional_price')
                                            ->label('Harga Tambahan (Rp) - Opsional')
                                            ->numeric()
                                            ->prefix('+ Rp')
                                            ->default(0),
                                        Forms\Components\Toggle::make('is_active')
                                            ->label('Aktif')
                                            ->required()
                                            ->default(true),
                                        Forms\Components\TextInput::make('sort_order')
                                            ->label('Urutan')
                                            ->numeric()
                                            ->default(0),
                                    ])
                                    ->columns(2)
                                    ->itemLabel(fn (array $state): ?string => $state['name'] ?? null)
                                    ->columnSpanFull(),
                            ]),

                        Forms\Components\Tabs\Tab::make('Topping & Addons')
                            ->schema([
                                Forms\Components\CheckboxList::make('addons')
                                    ->label('Pilih Addons yang Berlaku untuk Produk Ini')
                                    ->relationship('addons', 'name')
                                    ->columns(2)
                                    ->columnSpanFull(),
                            ]),

                        Forms\Components\Tabs\Tab::make('Pengaturan Tampil Home')
                            ->schema([
                                Forms\Components\Toggle::make('is_featured')
                                    ->label('Tampilkan di Banner Utama (Featured)')
                                    ->default(false),
                                Forms\Components\Toggle::make('is_best_seller')
                                    ->label('Tampilkan sebagai Menu Best Seller')
                                    ->default(false),
                                Forms\Components\Toggle::make('is_recommended')
                                    ->label('Tampilkan sebagai Rekomendasi Hari Ini')
                                    ->default(false),
                            ])->columns(3),
                    ])->columnSpanFull()
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('image')
                    ->label('Foto'),
                Tables\Columns\TextColumn::make('name')
                    ->label('Nama Produk')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('category.name')
                    ->label('Kategori')
                    ->sortable(),
                Tables\Columns\TextColumn::make('base_price')
                    ->label('Harga Dasar')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('badge')
                    ->label('Label')
                    ->badge()
                    ->color('warning')
                    ->searchable(),
                Tables\Columns\SelectColumn::make('stock_status')
                    ->label('Stok')
                    ->options([
                        'available' => 'Tersedia',
                        'sold_out' => 'Habis',
                    ])
                    ->sortable(),
                Tables\Columns\SelectColumn::make('status')
                    ->label('Tampil')
                    ->options([
                        'published' => 'Publish',
                        'draft' => 'Draft',
                        'hidden' => 'Sembunyi',
                    ])
                    ->sortable(),
                Tables\Columns\IconColumn::make('is_best_seller')
                    ->label('Best Seller')
                    ->boolean()
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('category_id')
                    ->label('Kategori')
                    ->relationship('category', 'name'),
                Tables\Filters\SelectFilter::make('stock_status')
                    ->label('Status Stok')
                    ->options([
                        'available' => 'Tersedia',
                        'sold_out' => 'Habis',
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
                Tables\Actions\CreateAction::make(),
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
            'index' => Pages\ListProducts::route('/'),
            'create' => Pages\CreateProduct::route('/create'),
            'edit' => Pages\EditProduct::route('/{record}/edit'),
        ];
    }    
}
