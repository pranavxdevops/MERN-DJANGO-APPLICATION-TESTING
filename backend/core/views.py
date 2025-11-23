from django.http import JsonResponse

def hello(request):
    return JsonResponse({'greeting': 'Hello from Django API!'})
