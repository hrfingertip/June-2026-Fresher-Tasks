from django.core.management.base import BaseCommand
from django.utils import timezone
from django.db import transaction
from booking.models import Booking, BookingHistory


class Command(BaseCommand):
    help = 'Release expired booking holds (run via cron job every minute)'

    @transaction.atomic
    def handle(self, *args, **options):
        now = timezone.now()
        
        # Find all pending bookings with expired holds
        expired_bookings = Booking.objects.filter(
            status='pending',
            hold_expires_at__lt=now
        ).select_for_update()

        count = 0
        for booking in expired_bookings:
            # Release all seats back to available
            for seat in booking.seats.all():
                seat.status = 'available'
                seat.held_until = None
                seat.held_by_booking = None
                seat.save()
            
            # Mark booking as expired
            booking.status = 'expired'
            booking.save()
            
            # Create audit log
            BookingHistory.objects.create(
                booking=booking,
                action='hold_expired',
                details=f'Hold expired at {now}. Seats released.'
            )
            count += 1

        self.stdout.write(
            self.style.SUCCESS(f'Successfully released {count} expired holds')
        )
