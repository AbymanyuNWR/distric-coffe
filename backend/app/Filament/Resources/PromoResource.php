<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PromoResource\Pages;
use App\Filament\Resources\PromoResource\RelationManagers;
use App\Models\Promo;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class PromoResource extends Resource
{
    protected static ?string $model = Promo::class;

    protected static ?string $navigationIcon = 'heroicon-o-ticket';
    protected static ?string $navigationGroup = 'Marketing & Konten';
    protected static ?string $modelLabel = 'Promo Kupon';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Informasi Utama Kupon')
                    ->schema([
                        Forms\Components\TextInput::make('code')
                            ->label('Kode Promo (KAPITAL)')
                            ->required()
                            ->maxLength(50)
                            ->unique(Promo::class, 'code', ignoreRecord: true)
                            ->dehydrateStateUsing(fn ($state) => strtoupper($state)),
                        Forms\Components\TextInput::make('name')
                            ->label('Nama Promo')
                            ->required()
                            ->maxLength(255),
                        Forms\Components\Textarea::make('description')
                            ->label('Deskripsi Ketentuan Promo')
                            ->maxLength(65535)
                            ->columnSpanFull(),
                    ])->columns(2),

                Forms\Components\Section::make('Nilai & Persyaratan Diskon')
                    ->schema([
                        Forms\Components\Select::make('discount_type')
                            ->label('Jenis Diskon')
                            ->options([
                                'percentage' => 'Persentase (%)',
                                'fixed' => 'Potongan Tetap (Rupiah)',
                            ])
                            ->required()
                            ->default('percentage'),
                        Forms\Components\TextInput::make('discount_value')
                            ->label('Besar Diskon')
                            ->numeric()
                            ->required()
                            ->default(0),
                        Forms\Components\TextInput::make('minimum_order')
                            ->label('Minimum Belanja (Rp)')
                            ->numeric()
                            ->prefix('Rp')
                            ->default(0),
                        Forms\Components\TextInput::make('maximum_discount')
                            ->label('Maksimal Diskon (Rp) - 0 jika tanpa limit')
                            ->numeric()
                            ->prefix('Rp')
                            ->default(0),
                    ])->columns(2),

                Forms\Components\Section::make('Masa Berlaku & Penggunaan')
                    ->schema([
                        Forms\Components\DateTimePicker::make('start_date')
                            ->label('Tanggal Mulai')
                            ->native(false),
                        Forms\Components\DateTimePicker::make('end_date')
                            ->label('Tanggal Selesai')
                            ->native(false),
                        Forms\Components\TextInput::make('usage_limit')
                            ->label('Limit Total Kuota Penggunaan')
                            ->numeric()
                            ->placeholder('Tak Terbatas jika kosong'),
                        Forms\Components\TextInput::make('used_count')
                            ->label('Sudah Digunakan')
                            ->numeric()
                            ->disabled()
                            ->default(0),
                        Forms\Components\Toggle::make('is_active')
                            ->label('Aktif')
                            ->required()
                            ->default(true)
                            ->columnSpanFull(),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('code')
                    ->label('Kode Promo')
                    ->badge()
                    ->color('success')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('name')
                    ->label('Nama Promo')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('discount_type')
                    ->label('Tipe')
                    ->badge()
                    ->color(fn (string $state): string => $state === 'percentage' ? 'info' : 'warning')
                    ->formatStateUsing(fn (string $state): string => $state === 'percentage' ? 'Persentase' : 'Nominal Tetap'),
                Tables\Columns\TextColumn::make('discount_value')
                    ->label('Nilai Diskon')
                    ->sortable()
                    ->formatStateUsing(fn ($record): string => $record->discount_type === 'percentage' ? $record->discount_value . '%' : 'Rp' . number_format($record->discount_value, 0, ',', '.')),
                Tables\Columns\TextColumn::make('minimum_order')
                    ->label('Min Belanja')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('used_count')
                    ->label('Penggunaan')
                    ->formatStateUsing(fn ($record) => $record->used_count . ' / ' . ($record->usage_limit ?? '∞'))
                    ->sortable(),
                Tables\Columns\IconColumn::make('is_active')
                    ->label('Aktif')
                    ->boolean()
                    ->sortable(),
                Tables\Columns\TextColumn::make('end_date')
                    ->label('Masa Berakhir')
                    ->dateTime()
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\ToggledFilter::make('is_active')
                    ->label('Hanya Promo Aktif')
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
            'index' => Pages\ListPromos::route('/'),
            'create' => Pages\CreatePromo::route('/create'),
            'edit' => Pages\EditPromo::route('/{record}/edit'),
        ];
    }    
}
