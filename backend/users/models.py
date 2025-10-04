from django.db import models
from django.conf import settings # Use settings.AUTH_USER_MODEL for users
from books.models import Book # Import the Book model

class Wishlist(models.Model):
    """
    Stores a user's collection of desired books (supports WishList.jsx).
    One user has one wishlist, which can contain many books.
    """
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    books = models.ManyToManyField(Book, related_name='wishlisted_by')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Wishlist for {self.user.username}"
