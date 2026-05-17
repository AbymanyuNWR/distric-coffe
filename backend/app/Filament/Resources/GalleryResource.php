<?php

namespace App\Filament\Resources;

use App\Filament\Resources\GalleryResource\Pages;
use App\Filament\Resources\GalleryResource\RelationManagers;
use App\Models\Gallery;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class GalleryResource extends Resource
{
    protected static ?string $model = Gallery::class;

    protected static ?string $navigationIcon = 'heroicon-o-camera';
    protected static ?string $navigationGroup = 'Marketing & Konten';
    protected static ?string $modelLabel = 'Galeri Foto';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Foto Album')
                    ->schema([
                        Forms\Components\TextInput::make('title')
                            ->label('Judul Foto')
                            ->maxLength(255),
                        Forms\Components\Select::make('category')
                            ->label('Kategori Album')
                            ->options([
                                'ambience' => 'Suasana Cafe (Ambience)',
                                'coffee' => 'Kopi & Racikan (Coffee)',
                                'food' => 'Makanan & Makanan Ringan (Food)',
                                'barista' => 'Aktivitas Barista (Barista)',
                            ])
                            ->required()
                            ->default('ambience'),
                        Forms\Components\FileUpload::make('image')
                            ->label('File Gambar')
                            ->image()
                            ->directory('gallery')
                            ->required(),
                        Forms\Components\Textarea::make('description')
                            ->label('Keterangan Singkat')
                            ->maxLength(65535)
                            ->columnSpanFull(),
                        Forms\Components\Toggle::make('is_active')
                            ->label('Tampilkan')
                            ->required()
                            ->default(true),
                        Forms\Components\TextInput::make('sort_order')
                            ->label('Urutan')
                            ->numeric()
                            ->default(0),
                    ])->columns(2)
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('image')
                    ->label('Foto'),
                Tables\Columns\TextColumn::make('title')
                    ->label('Judul Foto')
                    ->placeholder('(Tanpa Judul)')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('category')
                    ->label('Kategori')
                    ->badge()
                    ->color(fn (string $state): string => [
                        'ambience' => 'info',
                        'coffee' => 'success',
                        'food' => 'warning',
                        'barista' => 'danger'
                    ][$state] ?? 'primary')
                    ->sortable(),
                Tables\Columns\IconColumn::make('is_active')
                    ->label('Tampil')
                    ->boolean()
                    ->sortable(),
                Tables\Columns\TextColumn::make('sort_order')
                    ->label('Urutan')
                    ->numeric()
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('category')
                    ->label('Kategori Album')
                    ->options([
                        'ambience' => 'Suasana Cafe',
                        'coffee' => 'Kopi & Racikan',
                        'food' => 'Makanan & Cemilan',
                        'barista' => 'Aktivitas Barista',
                    ])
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
            'index' => Pages\ListGalleries::route('/'),
            'create' => Pages\CreateGallery::route('/create'),
            'edit' => Pages\EditGallery::route('/{record}/edit'),
        ];
    }    
}
