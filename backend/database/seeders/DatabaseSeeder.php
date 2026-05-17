<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\WebsiteSetting;
use App\Models\ProductCategory;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Addon;
use App\Models\Promo;
use App\Models\Testimonial;
use App\Models\Gallery;
use App\Models\QuizQuestion;
use App\Models\QuizOption;
use App\Models\QuizResult;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Admin User
        User::create([
            'name' => 'Admin District Coffe',
            'email' => 'admin@districcoffe.com',
            'password' => Hash::make('password123'),
        ]);

        // 2. Website Settings
        WebsiteSetting::create([
            'site_name' => 'Distric Coffe',
            'tagline' => 'Tempat Rasa dan Cerita Bertemu',
            'logo' => null,
            'favicon' => null,
            'description' => 'Distric Coffe menghadirkan racikan kopi premium dari biji kopi pilihan nusantara. Dibuat dengan cinta oleh barista berpengalaman untuk menemani setiap cerita dan produktivitas Anda.',
            'phone' => '+6281234567890',
            'whatsapp_number' => '6281234567890',
            'email' => 'hello@districcoffe.com',
            'address' => 'Jl. Kopi Premium No. 45, Jakarta Selatan, Indonesia',
            'google_maps_embed' => '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2625293217743!2d106.80931537586524!3d-6.2290740937590855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d300fbfd9%3A0xc3f5c71b69eb70b2!2sSudirman%20Central%20Business%20District!5e0!3m2!1sid!2sid!4v1715878902500!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
            'instagram_url' => 'https://instagram.com/districcoffe',
            'tiktok_url' => 'https://tiktok.com/@districcoffe',
            'opening_hours' => 'Senin - Minggu: 09.00 - 22.00 WIB',
            'footer_text' => '© ' . date('Y') . ' Distric Coffe. Premium Coffee Experience. All Rights Reserved.',
        ]);

        // 3. Product Categories
        $catCoffee = ProductCategory::create([
            'name' => 'Espresso Based',
            'slug' => 'espresso-based',
            'description' => 'Kopi klasik berbasis espresso berkualitas tinggi.',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $catSignature = ProductCategory::create([
            'name' => 'Signature Coffee',
            'slug' => 'signature-coffee',
            'description' => 'Racikan kopi khas Distric Coffe yang disukai semua kalangan.',
            'is_active' => true,
            'sort_order' => 2,
        ]);

        $catMilkBased = ProductCategory::create([
            'name' => 'Milk Based',
            'slug' => 'milk-based',
            'description' => 'Minuman susu non-kopi yang lezat dan creamy.',
            'is_active' => true,
            'sort_order' => 3,
        ]);

        $catFrappe = ProductCategory::create([
            'name' => 'Ice Blended / Frappe',
            'slug' => 'ice-blended-frappe',
            'description' => 'Ice blended dingin, manis, dan menyegarkan.',
            'is_active' => true,
            'sort_order' => 4,
        ]);

        $catSnacks = ProductCategory::create([
            'name' => 'Pastry & Snacks',
            'slug' => 'pastry-snacks',
            'description' => 'Teman ngopi terbaik mulai dari croissant hingga kentang goreng.',
            'is_active' => true,
            'sort_order' => 5,
        ]);

        // 4. Addons
        $addonExtraShot = Addon::create(['name' => 'Extra Shot Espresso', 'price' => 5000, 'description' => 'Tambahan 1 shot espresso', 'is_active' => true]);
        $addonCaramelSyrup = Addon::create(['name' => 'Caramel Syrup', 'price' => 4000, 'description' => 'Tambahan sirup caramel manis gurih', 'is_active' => true]);
        $addonVanillaSyrup = Addon::create(['name' => 'Vanilla Syrup', 'price' => 4000, 'description' => 'Tambahan sirup vanilla wangi', 'is_active' => true]);
        $addonOatMilk = Addon::create(['name' => 'Oat Milk substitute', 'price' => 7000, 'description' => 'Ganti susu sapi dengan Oat Milk premium', 'is_active' => true]);
        $addonWhippedCream = Addon::create(['name' => 'Whipped Cream', 'price' => 4000, 'description' => 'Topping whipped cream tebal', 'is_active' => true]);
        $addonCheeseCream = Addon::create(['name' => 'Cheese Cream', 'price' => 5000, 'description' => 'Topping cream cheese asin gurih', 'is_active' => true]);

        // 5. Products & Product Variants & Addons Association
        // Product 1: Caramel Latte (Signature)
        $pCaramel = Product::create([
            'category_id' => $catSignature->id,
            'name' => 'Caramel Latte',
            'slug' => 'caramel-latte',
            'short_description' => 'Espresso dengan susu segar hangat bercampur saus karamel premium.',
            'description' => 'Perpaduan sempurna antara rasa espresso yang bold, kelembutan susu segar, dan rasa manis gurih dari saus karamel premium. Cocok untuk menemani waktu bersantai Anda.',
            'base_price' => 22000,
            'image' => 'images/caramel_latte.jpg',
            'badge' => 'Best Seller',
            'is_featured' => true,
            'is_best_seller' => true,
            'is_recommended' => true,
            'stock_status' => 'available',
            'status' => 'published',
            'sort_order' => 1,
        ]);
        ProductVariant::create(['product_id' => $pCaramel->id, 'name' => 'Small', 'price' => 22000, 'additional_price' => 0, 'sort_order' => 1]);
        ProductVariant::create(['product_id' => $pCaramel->id, 'name' => 'Medium', 'price' => 28000, 'additional_price' => 6000, 'sort_order' => 2]);
        ProductVariant::create(['product_id' => $pCaramel->id, 'name' => 'Large', 'price' => 34000, 'additional_price' => 12000, 'sort_order' => 3]);
        $pCaramel->addons()->attach([$addonExtraShot->id, $addonCaramelSyrup->id, $addonOatMilk->id]);

        // Product 2: Americano Classic (Espresso Based)
        $pAmericano = Product::create([
            'category_id' => $catCoffee->id,
            'name' => 'Americano Classic',
            'slug' => 'americano-classic',
            'short_description' => 'Double shot espresso dicampur air panas.',
            'description' => 'Bagi Anda penikmat kopi sejati yang mendambakan rasa kopi hitam murni yang bold, pekat, bersih, dan berenergi. Dapat disajikan panas maupun dengan es batu.',
            'base_price' => 18000,
            'image' => 'images/americano.jpg',
            'badge' => 'Classic',
            'is_featured' => true,
            'is_best_seller' => false,
            'is_recommended' => true,
            'stock_status' => 'available',
            'status' => 'published',
            'sort_order' => 2,
        ]);
        ProductVariant::create(['product_id' => $pAmericano->id, 'name' => 'Medium', 'price' => 18000, 'additional_price' => 0, 'sort_order' => 1]);
        ProductVariant::create(['product_id' => $pAmericano->id, 'name' => 'Large', 'price' => 22000, 'additional_price' => 4000, 'sort_order' => 2]);
        $pAmericano->addons()->attach([$addonExtraShot->id, $addonVanillaSyrup->id]);

        // Product 3: District Cappuccino (Espresso Based)
        $pCappuccino = Product::create([
            'category_id' => $catCoffee->id,
            'name' => 'District Cappuccino',
            'slug' => 'district-cappuccino',
            'short_description' => 'Espresso dengan susu dan busa susu tebal di atasnya.',
            'description' => 'Perpaduan klasik espresso, susu hangat yang gurih, dan lapisan tebal microfoam susu di atasnya. Disajikan dengan taburan bubuk cokelat premium di atas foam.',
            'base_price' => 20000,
            'image' => 'images/cappuccino.jpg',
            'badge' => 'Signature Blend',
            'is_featured' => true,
            'is_best_seller' => true,
            'is_recommended' => false,
            'stock_status' => 'available',
            'status' => 'published',
            'sort_order' => 3,
        ]);
        ProductVariant::create(['product_id' => $pCappuccino->id, 'name' => 'Medium', 'price' => 20000, 'additional_price' => 0, 'sort_order' => 1]);
        ProductVariant::create(['product_id' => $pCappuccino->id, 'name' => 'Large', 'price' => 25000, 'additional_price' => 5000, 'sort_order' => 2]);
        $pCappuccino->addons()->attach([$addonExtraShot->id, $addonOatMilk->id]);

        // Product 4: Matcha Latte (Milk Based)
        $pMatcha = Product::create([
            'category_id' => $catMilkBased->id,
            'name' => 'Matcha Premium Latte',
            'slug' => 'matcha-premium-latte',
            'short_description' => 'Bubuk matcha murni Jepang berpadu susu segar.',
            'description' => 'Rasa teh hijau Jepang (Uji Matcha) premium yang otentik, sedikit pahit khas teh, dipadukan susu segar nan manis creamy. Solusi segar penambah fokus non-kopi.',
            'base_price' => 22000,
            'image' => 'images/matcha_latte.jpg',
            'badge' => 'Favorit Non-Coffee',
            'is_featured' => false,
            'is_best_seller' => true,
            'is_recommended' => true,
            'stock_status' => 'available',
            'status' => 'published',
            'sort_order' => 4,
        ]);
        ProductVariant::create(['product_id' => $pMatcha->id, 'name' => 'Medium', 'price' => 22000, 'additional_price' => 0, 'sort_order' => 1]);
        ProductVariant::create(['product_id' => $pMatcha->id, 'name' => 'Large', 'price' => 27000, 'additional_price' => 5000, 'sort_order' => 2]);
        $pMatcha->addons()->attach([$addonVanillaSyrup->id, $addonOatMilk->id, $addonCheeseCream->id]);

        // Product 5: Vanilla Frappe (Ice Blended / Frappe)
        $pFrappe = Product::create([
            'category_id' => $catFrappe->id,
            'name' => 'Vanilla Coffee Frappe',
            'slug' => 'vanilla-coffee-frappe',
            'short_description' => 'Espresso, susu, vanilla syrup diblender dengan es batu.',
            'description' => 'Kopi susu blender yang creamy, manis harum vanilla, disajikan dingin dengan topping whipped cream melimpah serta siraman saus karamel di atasnya. Pencuci mulut yang sempurna.',
            'base_price' => 25000,
            'image' => 'images/vanilla_frappe.jpg',
            'badge' => 'Sweet Treat',
            'is_featured' => false,
            'is_best_seller' => false,
            'is_recommended' => true,
            'stock_status' => 'available',
            'status' => 'published',
            'sort_order' => 5,
        ]);
        ProductVariant::create(['product_id' => $pFrappe->id, 'name' => 'Medium', 'price' => 25000, 'additional_price' => 0, 'sort_order' => 1]);
        ProductVariant::create(['product_id' => $pFrappe->id, 'name' => 'Large', 'price' => 30000, 'additional_price' => 5000, 'sort_order' => 2]);
        $pFrappe->addons()->attach([$addonExtraShot->id, $addonWhippedCream->id, $addonCaramelSyrup->id]);

        // Product 6: Almond Croissant (Snack)
        $pCroissant = Product::create([
            'category_id' => $catSnacks->id,
            'name' => 'Butter Almond Croissant',
            'slug' => 'butter-almond-croissant',
            'short_description' => 'Pastry mentega renyah berlapis dengan taburan kacang almond.',
            'description' => 'Croissant mentega tradisional Perancis bertekstur flaky (renyah berlayer), diisi dengan krim almond manis lembut dan ditaburi potongan kacang almond panggang gurih di atasnya. Dipanaskan sebelum disajikan.',
            'base_price' => 19000,
            'image' => 'images/croissant.jpg',
            'badge' => 'Warm Pastry',
            'is_featured' => true,
            'is_best_seller' => false,
            'is_recommended' => false,
            'stock_status' => 'available',
            'status' => 'published',
            'sort_order' => 6,
        ]);
        ProductVariant::create(['product_id' => $pCroissant->id, 'name' => 'Standard', 'price' => 19000, 'additional_price' => 0, 'sort_order' => 1]);

        // 6. Promos
        Promo::create([
            'code' => 'COFFEE10',
            'name' => 'Diskon Pembukaan 10%',
            'description' => 'Diskon sebesar 10% untuk semua menu dengan pembelian minimal Rp50.000.',
            'discount_type' => 'percentage',
            'discount_value' => 10.00,
            'minimum_order' => 50000,
            'maximum_discount' => 20000,
            'start_date' => now()->subDay(),
            'end_date' => now()->addMonths(6),
            'usage_limit' => 500,
            'used_count' => 0,
            'is_active' => true,
        ]);

        Promo::create([
            'code' => 'LATTELOVER',
            'name' => 'Latte Mania Potongan Rp5.000',
            'description' => 'Potongan harga langsung sebesar Rp5.000 dengan minimal belanja Rp25.000.',
            'discount_type' => 'fixed',
            'discount_value' => 5000.00,
            'minimum_order' => 25000,
            'maximum_discount' => 5000,
            'start_date' => now()->subDay(),
            'end_date' => now()->addMonths(3),
            'usage_limit' => 1000,
            'used_count' => 0,
            'is_active' => true,
        ]);

        // 7. Testimonials
        Testimonial::create([
            'customer_name' => 'Abymanyu N.W.',
            'photo' => null,
            'rating' => 5,
            'message' => 'Caramel Latte di sini benar-benar juaranya! Rasanya seimbang antara rasa manis karamel dan kopinya. Website barunya juga super gampang dipakainya untuk pesan cepat.',
            'favorite_product' => 'Caramel Latte',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Testimonial::create([
            'customer_name' => 'Sarah Clarissa',
            'photo' => null,
            'rating' => 5,
            'message' => 'Tempatnya cozy banget untuk WFB (Work From Cafe), dan kopi Americano-nya segar dan bold. Kuis rekomendasinya membantu banget pas pertama kali bingung mau pesan apa!',
            'favorite_product' => 'Americano Classic',
            'is_active' => true,
            'sort_order' => 2,
        ]);

        Testimonial::create([
            'customer_name' => 'Rangga Setiawan',
            'photo' => null,
            'rating' => 4,
            'message' => 'Suka banget dengan Almond Croissant yang disajikan hangat renyah bareng Cappuccino. Pembelian lewat WA berjalan lancar dan ramah layanannya.',
            'favorite_product' => 'Butter Almond Croissant',
            'is_active' => true,
            'sort_order' => 3,
        ]);

        // 8. Galleries
        Gallery::create(['title' => 'Tampilan Depan Bar', 'image' => 'images/gallery_bar.jpg', 'category' => 'ambience', 'description' => 'Mesin kopi profesional SCALA dengan barista ramah siap meracik kopi Anda.', 'is_active' => true, 'sort_order' => 1]);
        Gallery::create(['title' => 'Caramel Latte Signature', 'image' => 'images/gallery_coffee.jpg', 'category' => 'coffee', 'description' => 'Detail kelembutan saus karamel premium di atas busa kopi susu.', 'is_active' => true, 'sort_order' => 2]);
        Gallery::create(['title' => 'Sudut Cozy Cafe', 'image' => 'images/gallery_seating.jpg', 'category' => 'ambience', 'description' => 'Sudut favorit pelanggan dengan sofa empuk untuk kerja maupun santai.', 'is_active' => true, 'sort_order' => 3]);
        Gallery::create(['title' => 'Barista Seni Latte', 'image' => 'images/gallery_barista.jpg', 'category' => 'barista', 'description' => 'Tangan dingin barista menggambar seni bunga di atas cangkir kopi.', 'is_active' => true, 'sort_order' => 4]);

        // 9. Quiz Questions & Options & Results Mappings
        // Q1: Rasa Kopi
        $q1 = QuizQuestion::create(['question' => 'Bagaimana tingkat kesukaan rasa kopi yang Anda inginkan?', 'description' => 'Pilih tingkat kepekatan kopi.', 'sort_order' => 1, 'is_active' => true]);
        QuizOption::create(['question_id' => $q1->id, 'option_text' => 'Strong, pekat, pahit murni berenergi', 'score_type' => 'strong', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q1->id, 'option_text' => 'Lembut, gurih berpadu susu (Creamy)', 'score_type' => 'creamy', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q1->id, 'option_text' => 'Manis, harum caramel/vanilla, tidak pahit', 'score_type' => 'sweet', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q1->id, 'option_text' => 'Segar, dingin diblender (Frappe)', 'score_type' => 'fresh', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q1->id, 'option_text' => 'Saya lebih memilih minuman non-kopi (Matcha/Teh)', 'score_type' => 'non_coffee', 'score_value' => 2]);

        // Q2: Tambahan Susu
        $q2 = QuizQuestion::create(['question' => 'Apakah Anda ingin kopi Anda dipadukan dengan susu?', 'description' => 'Preferensi produk susu.', 'sort_order' => 2, 'is_active' => true]);
        QuizOption::create(['question_id' => $q2->id, 'option_text' => 'Tidak, saya suka black coffee murni tanpa susu', 'score_type' => 'strong', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q2->id, 'option_text' => 'Sedikit susu agar seimbang', 'score_type' => 'creamy', 'score_value' => 1]);
        QuizOption::create(['question_id' => $q2->id, 'option_text' => 'Banyak susu agar sangat creamy', 'score_type' => 'creamy', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q2->id, 'option_text' => 'Ganti susu dengan alternatif nabati (Oat Milk) atau non-kopi', 'score_type' => 'non_coffee', 'score_value' => 2]);

        // Q3: Waktu Konsumsi
        $q3 = QuizQuestion::create(['question' => 'Kapan biasanya Anda meminum minuman ini?', 'description' => 'Waktu terbaik untuk menikmati kopi.', 'sort_order' => 3, 'is_active' => true]);
        QuizOption::create(['question_id' => $q3->id, 'option_text' => 'Pagi hari untuk mendongkrak fokus bekerja', 'score_type' => 'strong', 'score_value' => 1]);
        QuizOption::create(['question_id' => $q3->id, 'option_text' => 'Siang hari yang terik, butuh kesegaran dingin', 'score_type' => 'fresh', 'score_value' => 1]);
        QuizOption::create(['question_id' => $q3->id, 'option_text' => 'Sore hari santai sembari ngemil pastry', 'score_type' => 'creamy', 'score_value' => 1]);
        QuizOption::create(['question_id' => $q3->id, 'option_text' => 'Malam hari untuk bersenda gurau manis', 'score_type' => 'sweet', 'score_value' => 1]);

        // Q4: Tingkat Kemanisan
        $q4 = QuizQuestion::create(['question' => 'Bagaimana tingkat kemanisan yang Anda sukai?', 'description' => 'Pilih level gula.', 'sort_order' => 4, 'is_active' => true]);
        QuizOption::create(['question_id' => $q4->id, 'option_text' => 'Tanpa gula sama sekali (No Sugar)', 'score_type' => 'strong', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q4->id, 'option_text' => 'Sedikit manis gurih saja (Less Sugar)', 'score_type' => 'creamy', 'score_value' => 1]);
        QuizOption::create(['question_id' => $q4->id, 'option_text' => 'Manis normal berpadu sirup rasa', 'score_type' => 'sweet', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q4->id, 'option_text' => 'Manis legit diselimuti krim busa tebal', 'score_type' => 'sweet', 'score_value' => 2]);

        // Q5: Mood Hari Ini
        $q5 = QuizQuestion::create(['question' => 'Apa mood utama Anda hari ini?', 'description' => 'Kondisi perasaan saat ini.', 'sort_order' => 5, 'is_active' => true]);
        QuizOption::create(['question_id' => $q5->id, 'option_text' => 'Butuh konsentrasi penuh dan kejernihan pikiran', 'score_type' => 'strong', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q5->id, 'option_text' => 'Ingin rileks, santai, dan menikmati momen lembut', 'score_type' => 'creamy', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q5->id, 'option_text' => 'Butuh mood booster manis karena lelah', 'score_type' => 'sweet', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q5->id, 'option_text' => 'Butuh yang dingin menyegarkan tenggorokan', 'score_type' => 'fresh', 'score_value' => 2]);
        QuizOption::create(['question_id' => $q5->id, 'option_text' => 'Ingin menikmati kelezatan premium alami bebas kafein', 'score_type' => 'non_coffee', 'score_value' => 2]);

        // 10. Quiz Results
        QuizResult::create([
            'result_type' => 'strong',
            'title' => 'Pencinta Kopi Hitam Murni (The Bold Purest)',
            'description' => 'Anda menyukai karakter rasa kopi asli yang kuat, bersahaja, bersih, dan berenergi tinggi untuk mendongkrak fokus Anda tanpa pemanis tambahan. Pilihan klasik penikmat kopi sejati!',
            'recommended_product_id' => $pAmericano->id,
            'image' => 'images/result_strong.jpg',
            'is_active' => true,
        ]);

        QuizResult::create([
            'result_type' => 'creamy',
            'title' => 'Kopi Lembut Berbusa (The Smooth Operator)',
            'description' => 'Anda menyukai perpaduan rasa kopi espresso yang seimbang berpadu dengan gurihnya susu segar hangat dan busa lembut microfoam di atasnya. Cita rasa seimbang yang menghangatkan suasana!',
            'recommended_product_id' => $pCappuccino->id,
            'image' => 'images/result_creamy.jpg',
            'is_active' => true,
        ]);

        QuizResult::create([
            'result_type' => 'sweet',
            'title' => 'Kopi Manis Karamel (The Sweet Dreamer)',
            'description' => 'Anda sangat menyukai kopi susu dengan perpaduan sirup aromatik yang manis gurih nan mewah untuk menaikkan suasana hati Anda seketika. Caramel Latte kami adalah primadona manis yang paling pas!',
            'recommended_product_id' => $pCaramel->id,
            'image' => 'images/result_sweet.jpg',
            'is_active' => true,
        ]);

        QuizResult::create([
            'result_type' => 'fresh',
            'title' => 'Kopi Es Blender (The Fresh Blender)',
            'description' => 'Anda mendambakan kesegaran es kopi blender yang manis, sejuk, dipadukan susu premium serta topping whipped cream tebal di atasnya. Ice Blended Frappe kami siap memanjakan lidah Anda di siang hari!',
            'recommended_product_id' => $pFrappe->id,
            'image' => 'images/result_fresh.jpg',
            'is_active' => true,
        ]);

        QuizResult::create([
            'result_type' => 'non_coffee',
            'title' => 'Teh Hijau Matcha Autentik (The Green Tea Dreamer)',
            'description' => 'Anda menyukai kelezatan rasa minuman selain kopi yang padat rasa, menyehatkan, namun tetap manis dan creamy. Teh matcha murni Uji Jepang kami dipadukan susu segar adalah kenikmatan sejati bebas kafein kopi!',
            'recommended_product_id' => $pMatcha->id,
            'image' => 'images/result_matcha.jpg',
            'is_active' => true,
        ]);
    }
}
