<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\QuizService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Exception;

class QuizController extends Controller
{
    protected $quizService;

    public function __construct(QuizService $quizService)
    {
        $this->quizService = $quizService;
    }

    public function questions(): JsonResponse
    {
        $questions = $this->quizService->getQuestions();

        return response()->json([
            'success' => true,
            'data' => $questions
        ]);
    }

    public function calculate(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'option_ids' => 'required|array|min:1',
            'option_ids.*' => 'integer'
        ], [
            'option_ids.required' => 'Pilihan jawaban wajib diisi.',
            'option_ids.array' => 'Pilihan jawaban harus berupa array.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal.',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $result = $this->quizService->calculateResult($request->option_ids);
            return response()->json($result);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 400);
        }
    }
}
