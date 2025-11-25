from django.shortcuts import render
from rest_framework import generics, mixins
from .models import Books
from .serializers import BookSerializer



class BookListView(mixins.ListModelMixin, generics.GenericAPIView):
    queryset = Books.objects.all()
    serializer_class = BookSerializer

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)

# Create
class BookCreateView(mixins.CreateModelMixin, generics.GenericAPIView):
    queryset = Books.objects.all()
    serializer_class =BookSerializer

    def post(self, request, *args, **kwargs):
        return self.create(request, *args, **kwargs)


# Retrieve (single book)
class BookRetrieveView(mixins.RetrieveModelMixin, generics.GenericAPIView):
    queryset = Books.objects.all()
    serializer_class = BookSerializer

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)


# Update
class BookUpdateView(mixins.UpdateModelMixin, generics.GenericAPIView):
    queryset = Books.objects.all()
    serializer_class = BookSerializer

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)


# Delete
class BookDeleteView(mixins.DestroyModelMixin, generics.GenericAPIView):
    queryset = Books.objects.all()
    serializer_class = BookSerializer

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
