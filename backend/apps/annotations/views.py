from rest_framework import viewsets
from rest_framework.exceptions import PermissionDenied
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated

from .models import AnnotationImage, Polygon
from .serializers import AnnotationImageSerializer, PolygonSerializer


class AnnotationImageViewSet(viewsets.ModelViewSet):
    """
    GET  /api/v1/annotations/images/         -> list current user's images
    POST /api/v1/annotations/images/         -> upload a new image (multipart)
    DELETE /api/v1/annotations/images/{id}/  -> remove an image + its polygons
    """

    serializer_class = AnnotationImageSerializer
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):
        return AnnotationImage.objects.filter(owner=self.request.user).prefetch_related("polygons")

    def perform_create(self, serializer):
        image = self.request.FILES.get("image")
        serializer.save(
            owner=self.request.user,
            original_filename=getattr(image, "name", ""),
        )


class PolygonViewSet(viewsets.ModelViewSet):
    """
    CRUD for polygons drawn on an image. Scoped so a user can only ever
    touch polygons that belong to their own images.

    GET  /api/v1/annotations/polygons/?image=<image_id>
    """

    serializer_class = PolygonSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Polygon.objects.filter(image__owner=self.request.user)
        image_id = self.request.query_params.get("image")
        if image_id:
            queryset = queryset.filter(image_id=image_id)
        return queryset

    def perform_create(self, serializer):
        image = serializer.validated_data.get("image")
        if image is None or image.owner_id != self.request.user.id:
            raise PermissionDenied("You do not own this image.")
        serializer.save()
