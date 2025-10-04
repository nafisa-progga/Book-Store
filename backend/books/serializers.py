from rest_framework import serializers
from .models import Author, Book

class AuthorSerializer(serializers.ModelSerializer):
    """
    Serializer for the Author model.
    """
    class Meta:
        model = Author
        fields = ['id', 'name', 'bio']

class BookSerializer(serializers.ModelSerializer):
    """
    Serializer for the Book model, nesting the Author data.
    """
    # Use AuthorSerializer to display author details instead of just the ID
    author = AuthorSerializer(read_only=True)

    class Meta:
        model = Book
        fields = [
            'id', 
            'title', 
            'author', 
            'isbn', 
            'price', 
            'stock', 
            'published_date', 
            'cover_image_url'
        ]
