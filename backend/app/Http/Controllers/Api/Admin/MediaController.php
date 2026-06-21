<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * Admin media library controller.
 */
class MediaController extends Controller
{
    /**
     * Accepted media folders.
     */
    private const FOLDERS = ['images', 'videos', 'audios'];

    /**
     * Display a listing of media files.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Media::query();

        $folder = $request->input('folder');
        if (in_array($folder, self::FOLDERS, true)) {
            $query->where('folder', $folder);
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search): void {
                $q->where('filename', 'like', "%{$search}%")
                  ->orWhere('original_name', 'like', "%{$search}%");
            });
        }

        // Get counts for each folder
        $counts = [
            'images' => Media::where('folder', 'images')->count(),
            'videos' => Media::where('folder', 'videos')->count(),
            'audios' => Media::where('folder', 'audios')->count(),
        ];

        $paginator = $query->latest()->paginate($request->integer('limit', 24));

        return response()->json([
            'success' => true,
            'message' => 'Media retrieved successfully.',
            'data' => [
                'data' => $paginator->map(fn (Media $media) => $this->serializeMedia($media))->values(),
                'meta' => [
                    'page' => $paginator->currentPage(),
                    'limit' => $paginator->perPage(),
                    'total' => $paginator->total(),
                    'totalPages' => $paginator->lastPage(),
                ],
                'counts' => $counts,
            ],
        ]);
    }

    /**
     * Store a newly uploaded media file.
     * Deduplicates by file content hash — if the exact same file was uploaded
     * before, returns the existing media record instead of creating a duplicate.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'file' => ['required', 'file', 'max:51200'],
            'folder' => ['required', 'string', 'in:images,videos,audios'],
        ]);

        $file = $request->file('file');
        $folder = $data['folder'];

        // Compute MD5 hash of the uploaded file to check for duplicates
        $fileHash = md5_file($file->getRealPath());

        // Check if this exact file already exists
        $existing = Media::where('file_hash', $fileHash)->first();
        if ($existing) {
            return response()->json([
                'success' => true,
                'message' => 'File already exists in the library.',
                'data' => $this->serializeMedia($existing),
            ], Response::HTTP_OK);
        }

        // Build a clean filename from the original name
        $originalName = $file->getClientOriginalName();
        $extension = $file->getClientOriginalExtension();
        $nameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
        
        // Replace spaces and special chars with dashes, lowercase
        $cleanName = preg_replace('/[^a-zA-Z0-9\-]/', '-', $nameWithoutExt);
        $cleanName = preg_replace('/-+/', '-', $cleanName); // collapse multiple dashes
        $cleanName = trim($cleanName, '-');
        
        if (empty($cleanName)) {
            $cleanName = 'file';
        }
        
        $cleanName = strtolower($cleanName);

        // Ensure unique filename
        $finalName = $cleanName;
        $counter = 1;
        $directory = "media/{$folder}";
        
        while (Storage::disk('public')->exists("{$directory}/{$finalName}.{$extension}")) {
            $finalName = "{$cleanName}-{$counter}";
            $counter++;
        }

        // Store the file with our custom name
        $path = $file->storeAs($directory, "{$finalName}.{$extension}", 'public');
        $url = "/storage/{$path}";

        $media = Media::create([
            'external_id' => Str::random(16),
            'filename' => "{$finalName}.{$extension}",
            'original_name' => $originalName,
            'path' => $url,
            'mime_type' => $file->getMimeType(),
            'folder' => $folder,
            'size' => $file->getSize(),
            'file_hash' => $fileHash,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'File uploaded successfully.',
            'data' => $this->serializeMedia($media),
        ], Response::HTTP_CREATED);
    }

    /**
     * Remove the specified media file.
     */
    public function destroy(Media $media): JsonResponse
    {
        // Check if other media records share the same file (same hash)
        $sharedCount = Media::where('file_hash', $media->file_hash)
            ->where('id', '!=', $media->id)
            ->count();

        // Only delete the physical file if no other records reference it
        if ($sharedCount === 0) {
            $diskPath = ltrim(str_replace('/storage/', '', parse_url($media->path, PHP_URL_PATH) ?? ''), '/');
            if ($diskPath && Storage::disk('public')->exists($diskPath)) {
                Storage::disk('public')->delete($diskPath);
            }
        }

        $media->delete();

        return response()->json([
            'success' => true,
            'message' => 'Media deleted successfully.',
            'data' => null,
        ]);
    }

    /**
     * Serialize a media record for the API.
     *
     * @return array<string, mixed>
     */
    private function serializeMedia(Media $media): array
    {
        return [
            'id' => (string) $media->id,
            'externalId' => $media->external_id,
            'filename' => $media->filename,
            'originalName' => $media->original_name,
            'path' => $media->path,
            'mimeType' => $media->mime_type,
            'folder' => $media->folder,
            'size' => $media->size,
            'fileHash' => $media->file_hash,
            'createdAt' => $media->created_at?->toIso8601String(),
        ];
    }
}
