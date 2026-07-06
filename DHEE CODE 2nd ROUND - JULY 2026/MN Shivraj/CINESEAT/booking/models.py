from django.db import models

# Create your models here.
MOVIE_CHOICES = [
    (1, 'Avatar'),
    (2, 'Mad Max'),
    (3, 'RRR'),
    (4, 'Dark Knight'),
    (5, 'Dark Knight Rises'),
]

class BookingModel(models.Model):
    name = models.CharField(max_length=200)
    tickets = models.IntegerField()
    movie = models.IntegerField(choices=MOVIE_CHOICES)

    def __str__(self):
        return self.name

    
