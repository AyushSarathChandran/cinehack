import re
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['POST'])
def script_analysis(request):
    try:
        uploaded_file = request.FILES.get('script_file')
        if not uploaded_file:
            return Response({'error': 'No file uploaded'}, status=400)

        if not uploaded_file.name.endswith('.txt'):
            return Response({'error': 'Only .txt files supported'}, status=400)

        text = uploaded_file.read().decode('utf-8')

        # Split into scenes based on "SCENE" markers
        # This regex splits at lines starting with SCENE (case-insensitive)
        parts = re.split(r'(?=^SCENE)', text, flags=re.MULTILINE)

        # Clean & prepare analysis list
        analysis = []
        for i, part in enumerate(parts):
            part_clean = part.strip()
            if not part_clean:
                continue
            # Summary: first 150 chars
            summary = part_clean[:150] + ('...' if len(part_clean) > 150 else '')
            analysis.append({'scene_no': len(analysis) + 1, 'summary': summary})

        return Response({
            'script_id': 1,
            'filename': uploaded_file.name,
            'analysis_data': analysis,
            'total_scenes': len(analysis)
        })

    except Exception as e:
        return Response({'error': str(e)}, status=500)
