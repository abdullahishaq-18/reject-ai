from django.urls import path

from .views import GenerateExcuseView

urlpatterns = [
    path("generate/", GenerateExcuseView.as_view()),
]
