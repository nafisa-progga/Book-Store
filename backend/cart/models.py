from django.db import models
from django.conf import settings
from books.models import Book # Import the Book model

class Cart(models.Model):
    """
    Represents the main shopping cart (supports Navbar count and Cart.jsx).
    A user can have one active cart.
    """
    # Cart linked to a user. If the user is anonymous, this can be null (managed by sessions)
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    # A unique identifier for anonymous/session-based carts (e.g., a UUID string)
    session_key = models.CharField(max_length=40, null=True, blank=True) 

    def __str__(self):
        return f"Cart ID: {self.id} for {self.user.username if self.user else 'Anonymous'}"

class CartItem(models.Model):
    """
    Represents a single item inside the Cart.
    """
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    book = models.ForeignKey(Book, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        # Ensures a book can only appear once in a given cart
        unique_together = ('cart', 'book')

    def __str__(self):
        return f"{self.quantity} x {self.book.title} in Cart {self.cart.id}"
