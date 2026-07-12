from django.conf import settings
from django.db import models


def annotation_image_path(instance, filename):
    return f"annotations/user_{instance.owner_id}/{filename}"


class AnnotationImage(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="annotation_images",
    )
    image = models.ImageField(upload_to=annotation_image_path)
    original_filename = models.CharField(max_length=255, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-uploaded_at"]

    def __str__(self):
        return self.original_filename or self.image.name


class Polygon(models.Model):
    """
    A single hand-drawn shape on an image.
    `points` is stored as a list of [x, y] pairs, normalized 0-1 relative
    to the image's width/height so annotations stay correct at any
    render size on the frontend.
    """

    image = models.ForeignKey(
        AnnotationImage,
        on_delete=models.CASCADE,
        related_name="polygons",
    )
    label = models.CharField(max_length=100, blank=True)
    points = models.JSONField()  # [[x1, y1], [x2, y2], ...]
    color = models.CharField(max_length=7, default="#22C55E")  # hex color
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]

    def __str__(self):
        return f"Polygon #{self.pk} on {self.image_id}"
