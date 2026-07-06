from django.shortcuts import redirect, render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import BookingModel, MOVIE_CHOICES
import json

# Create your views here.
def dashboard_view(request):
    return render(request, 'home.html', {'title': 'CINESEAT Dashboard'})

@csrf_exempt
def booking_view(request):
    if request.method == 'GET':
        return render(request, 'book_tickets.html', {'title': 'Book Tickets', 'movies': MOVIE_CHOICES})

    if request.method == 'POST':
        if request.content_type == 'application/json':
            try:
                payload = json.loads(request.body.decode('utf-8'))
            except json.JSONDecodeError:
                return JsonResponse({'success': False, 'error': 'Invalid JSON'}, status=400)
            data = payload
        else:
            data = request.POST

        name = (data.get('name') or '').strip()
        tickets = data.get('tickets')
        movie = data.get('movie')

        try:
            tickets_value = int(tickets)
        except (TypeError, ValueError):
            tickets_value = None

        if not name or tickets_value is None or tickets_value <= 0 or not movie:
            context = {
                'title': 'Book Tickets',
                'movies': MOVIE_CHOICES,
                'error': 'Please provide a valid name, tickets, and movie.',
            }
            return render(request, 'book_tickets.html', context)

        if BookingModel.objects.filter(name__iexact=name, tickets=tickets_value, movie=movie).exists():
            message = 'A booking with the same name, ticket count, and movie already exists.'
            if request.content_type == 'application/json':
                return JsonResponse({'success': False, 'error': message}, status=409)

            context = {
                'title': 'Book Tickets',
                'movies': MOVIE_CHOICES,
                'error': message,
            }
            return render(request, 'book_tickets.html', context)

        booking = BookingModel.objects.create(name=name, tickets=tickets_value, movie=movie)

        if request.content_type == 'application/json':
            return JsonResponse({'success': True, 'booking_id': booking.id}, status=201)

        return redirect('booking')

    return JsonResponse({'success': False, 'error': 'Method not allowed'}, status=405)


def book_tickets(request):
    return render(request, 'book_tickets.html', {'title': 'Book Tickets', 'movies': MOVIE_CHOICES})


def my_booking(request):
    bookings = BookingModel.objects.all().order_by('-id')
    return render(request, 'my_booking.html', {'title': 'My Bookings', 'bookings': bookings})
