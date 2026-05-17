<?php

namespace App\Filament\Resources;

use App\Filament\Resources\WebsiteSettingResource\Pages;
use App\Filament\Resources\WebsiteSettingResource\RelationManagers;
use App\Models\WebsiteSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class WebsiteSettingResource extends Resource
{
    protected static ?string $model = WebsiteSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-cog-6-tooth';
    protected static ?string $navigationGroup = 'Sistem';
    protected static ?string $modelLabel = 'Pengaturan Web';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Tabs::make('Pengaturan')
                    ->tabs([
                        Forms\Components\Tabs\Tab::make('Identitas Toko')
                            ->schema([
                                Forms\Components\TextInput::make('site_name')
                                    ->label('Nama Website / Brand')
                                    ->required()
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('tagline')
                                    ->label('Tagline Slogan')
                                    ->required()
                                    ->maxLength(255),
                                Forms\Components\Textarea::make('description')
                                    ->label('Deskripsi Toko')
                                    ->maxLength(65535)
                                    ->columnSpanFull(),
                                Forms\Components\FileUpload::make('logo')
                                    ->label('Logo Brand')
                                    ->image()
                                    ->directory('settings'),
                                Forms\Components\FileUpload::make('favicon')
                                    ->label('Favicon')
                                    ->image()
                                    ->directory('settings'),
                            ])->columns(2),

                        Forms\Components\Tabs\Tab::make('Kontak & Jam Buka')
                            ->schema([
                                Forms\Components\TextInput::make('phone')
                                    ->label('Nomor Telepon')
                                    ->placeholder('+62...')
                                    ->maxLength(25),
                                Forms\Components\TextInput::make('whatsapp_number')
                                    ->label('Nomor WhatsApp Order (dengan 62)')
                                    ->placeholder('e.g. 62812...')
                                    ->required()
                                    ->maxLength(25),
                                Forms\Components\TextInput::make('email')
                                    ->label('Email Kontak')
                                    ->email()
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('opening_hours')
                                    ->label('Jam Operasional')
                                    ->placeholder('e.g. Senin - Minggu: 09.00 - 22.00 WIB')
                                    ->required()
                                    ->maxLength(255),
                                Forms\Components\Textarea::make('address')
                                    ->label('Alamat Lengkap Cafe')
                                    ->maxLength(65535)
                                    ->columnSpanFull(),
                            ])->columns(2),

                        Forms\Components\Tabs\Tab::make('Sosial Media & Maps')
                            ->schema([
                                Forms\Components\TextInput::make('instagram_url')
                                    ->label('URL Instagram')
                                    ->url()
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('tiktok_url')
                                    ->label('URL TikTok')
                                    ->url()
                                    ->maxLength(255),
                                Forms\Components\Textarea::make('google_maps_embed')
                                    ->label('Google Maps Embed Iframe')
                                    ->placeholder('<iframe src="..."></iframe>')
                                    ->maxLength(65535)
                                    ->columnSpanFull(),
                            ])->columns(2),

                        Forms\Components\Tabs\Tab::make('Footer Teks')
                            ->schema([
                                Forms\Components\TextInput::make('footer_text')
                                    ->label('Teks Hak Cipta Footer')
                                    ->required()
                                    ->maxLength(255)
                                    ->columnSpanFull(),
                            ]),
                    ])->columnSpanFull()
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('site_name')
                    ->label('Nama Toko')
                    ->sortable(),
                Tables\Columns\TextColumn::make('phone')
                    ->label('Telepon'),
                Tables\Columns\TextColumn::make('whatsapp_number')
                    ->label('WhatsApp'),
                Tables\Columns\TextColumn::make('opening_hours')
                    ->label('Jam Buka'),
                Tables\Columns\TextColumn::make('updated_at')
                    ->label('Terakhir Diperbarui')
                    ->dateTime()
                    ->sortable(),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                // Disable bulk actions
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
            'index' => Pages\ListWebsiteSettings::route('/'),
            'create' => Pages\CreateWebsiteSetting::route('/create'),
            'edit' => Pages\EditWebsiteSetting::route('/{record}/edit'),
        ];
    }    
}
