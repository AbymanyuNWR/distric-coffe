<?php

namespace App\Services;

use App\Models\QuizQuestion;
use App\Models\QuizOption;
use App\Models\QuizResult;
use Exception;

class QuizService
{
    /**
     * Get all active questions with options.
     */
    public function getQuestions()
    {
        return QuizQuestion::with(['options'])
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get();
    }

    /**
     * Calculate quiz results based on chosen option IDs.
     *
     * @param array $optionIds
     * @return array [bool 'success', QuizResult|null 'result', array 'scores']
     */
    public function calculateResult(array $optionIds): array
    {
        if (empty($optionIds)) {
            throw new Exception('Anda harus memilih minimal satu jawaban.');
        }

        $options = QuizOption::whereIn('id', $optionIds)->get();

        // 1. Group and accumulate scores by type
        $scores = [
            'strong' => 0,
            'creamy' => 0,
            'sweet' => 0,
            'fresh' => 0,
            'non_coffee' => 0
        ];

        foreach ($options as $opt) {
            $type = $opt->score_type;
            if (array_key_exists($type, $scores)) {
                $scores[$type] += (int) $opt->score_value;
            }
        }

        // 2. Identify highest scoring category
        $highestType = 'creamy'; // default fallback
        $highestScore = -1;

        foreach ($scores as $type => $score) {
            if ($score > $highestScore) {
                $highestScore = $score;
                $highestType = $type;
            }
        }

        // 3. Fetch matched QuizResult along with the product, category, and variants
        $result = QuizResult::with(['product.category', 'product.variants'])
            ->where('result_type', $highestType)
            ->where('is_active', true)
            ->first();

        if (!$result) {
            // fallback to any active result
            $result = QuizResult::with(['product.category', 'product.variants'])
                ->where('is_active', true)
                ->first();
        }

        return [
            'success' => true,
            'result' => $result,
            'scores' => $scores
        ];
    }
}
