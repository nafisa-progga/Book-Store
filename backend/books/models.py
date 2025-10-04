from django.db import models
import uuid

class Author(models.Model):
    """
    Model for book authors.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=150, unique=True)
    bio = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name

class Book(models.Model):
    """
    Model for bookstore items.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    author = models.ForeignKey(
        Author, 
        on_delete=models.CASCADE, 
        related_name='books'
    )
    isbn = models.CharField(max_length=13, unique=True)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    stock = models.IntegerField(default=0)
    published_date = models.DateField()
    cover_image_url = models.URLField(
        max_length=500, 
        blank=True, 
        null=True,
        default='https://placehold.co/300x450/333333/FFFFFF?text=Book+Cover' # Placeholder image
    )

    class Meta:
        ordering = ['title']

    def __str__(self):
        return self.title
